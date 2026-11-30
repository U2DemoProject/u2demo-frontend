import { useEffect, useMemo, useRef, useState } from "react";
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import annotationPlugin from "chartjs-plugin-annotation";
import { Line } from "react-chartjs-2";
import DateRangePicker from "./DateRangePicker.jsx";
import ChartLoading from "./ChartLoading.jsx";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { useFormatters } from "../i18n/format.js";
import {
  appendForecast,
  fetchAggregateSeries,
  fetchAvailableDatesForMeters,
  fetchForecastForMeters,
} from "../utils/realEnergyData.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  annotationPlugin,
);

ChartJS.defaults.font.family =
  "'Poppins', ui-sans-serif, system-ui, sans-serif";

export default function ChartCard({
  title,
  profile,
  meterIds = null,
  meterLoading = false,
}) {
  const { t } = useLanguage();
  const { locale } = useFormatters();
  const [visible, setVisible] = useState({
    consumption: true,
    production: true,
  });

  const meterKey = (meterIds ?? []).join(",");
  const hasMeters = Array.isArray(meterIds) && meterIds.length > 0;

  const [availableDates, setAvailableDates] = useState(null);
  const [dateRange, setDateRange] = useState([null, null]);
  const [rangeStart, rangeEnd] = dateRange;

  useEffect(() => {
    let cancelled = false;
    if (meterLoading) return undefined;
    if (!hasMeters) {
      setAvailableDates([]);
      return undefined;
    }
    setAvailableDates(null);
    fetchAvailableDatesForMeters(meterIds)
      .then((dates) => {
        if (cancelled) return;
        setAvailableDates(dates);
        if (dates.length > 0) {
          const latest = dates[dates.length - 1];
          setDateRange([latest, latest]);
        }
      })
      .catch(() => {
        if (!cancelled) setAvailableDates([]);
      });
    return () => {
      cancelled = true;
    };
  }, [meterKey, meterLoading]);

  const chartWrapperRef = useRef(null);
  const [chartWidth, setChartWidth] = useState(0);
  useEffect(() => {
    const el = chartWrapperRef.current;
    if (!el) return undefined;
    const observer = new ResizeObserver((entries) => {
      setChartWidth(entries[0].contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const [realSeries, setRealSeries] = useState(null);
  const [seriesPending, setSeriesPending] = useState(false);
  useEffect(() => {
    let cancelled = false;
    if (!hasMeters || !rangeStart) {
      setRealSeries(null);
      setSeriesPending(false);
      return undefined;
    }
    setSeriesPending(true);
    fetchAggregateSeries(meterIds, rangeStart, rangeEnd ?? rangeStart, {
      consumptionLabel: profile?.consumptionLabel,
      productionLabel: profile?.productionLabel,
    })
      .then((s) => {
        if (!cancelled) {
          setRealSeries(s);
          setSeriesPending(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRealSeries(null);
          setSeriesPending(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [meterKey, rangeStart, rangeEnd, profile]);

  const [forecast, setForecast] = useState(null);
  useEffect(() => {
    let cancelled = false;
    setForecast(null);
    if (!hasMeters) return undefined;
    fetchForecastForMeters(meterIds)
      .then((f) => {
        if (!cancelled) setForecast(f);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [meterKey]);

  const series = useMemo(
    () => (realSeries ? appendForecast(realSeries, forecast) : null),
    [realSeries, forecast],
  );

  const datesLoading = meterLoading || availableDates === null;
  const hasData = Array.isArray(availableDates) && availableDates.length > 0;
  const resolving = datesLoading || seriesPending;

  const datasets = useMemo(() => {
    if (!series) return [];
    const forecastStart = series.forecastStartIndex ?? -1;
    const forecastDash = (ctx) =>
      forecastStart !== -1 && ctx.p0DataIndex >= forecastStart - 1
        ? [2, 3]
        : undefined;
    return [
      {
        key: "consumption",
        label: series.consumption.label,
        data: series.consumption.data,
        borderColor: "#8159a4",
        backgroundColor: "#8159a4",
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.35,
        hidden: !visible.consumption,
        segment: { borderDash: forecastDash },
      },
      {
        key: "production",
        label: series.production.label,
        data: series.production.data,
        borderColor: "#4b8cc6",
        backgroundColor: "#4b8cc6",
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.35,
        hidden: !visible.production,
        segment: { borderDash: forecastDash },
      },
    ];
  }, [series, visible]);

  const chart = useMemo(() => {
    if (!series) return null;

    const rawMax = Math.max(
      ...series.consumption.data,
      ...series.production.data,
    );
    const axisMax = Math.ceil(rawMax * 1.1 * 2) / 2;

    const spanMs =
      series.points.length > 1
        ? series.points[series.points.length - 1].getTime() -
          series.points[0].getTime()
        : 0;
    const totalHours = spanMs / 3600000 || 24;
    const estimatedLabelWidth = 38;
    const maxLabels = Math.max(
      3,
      Math.floor((chartWidth || 320) / estimatedLabelWidth),
    );
    const niceSteps = [1, 2, 3, 4, 6, 8, 12, 24];
    const hourStep =
      niceSteps.find((step) => totalHours / step <= maxLabels) ?? 24;

    const futureIndex = series.forecastStartIndex ?? -1;
    const isMixed = futureIndex > 0;
    const annotations = {};
    if (isMixed) {
      annotations.splitLine = {
        type: "line",
        xMin: futureIndex,
        xMax: futureIndex,
        borderColor: "#d1d5db",
        borderWidth: 1,
        borderDash: [4, 4],
      };
      annotations.historicalLabel = {
        type: "label",
        xValue: futureIndex,
        yValue: axisMax,
        yAdjust: 12,
        xAdjust: -60,
        content: [t("← Historical")],
        color: "#5c5c5c",
        font: { size: 11 },
      };
      annotations.forecastLabel = {
        type: "label",
        xValue: futureIndex,
        yValue: axisMax,
        yAdjust: 12,
        xAdjust: 60,
        content: [t("Forecast →")],
        color: "#5c5c5c",
        font: { size: 11 },
      };
    }

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      locale,
      interaction: { mode: "nearest", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#262626",
          padding: 10,
          cornerRadius: 8,
          displayColors: false,
          titleFont: { weight: "normal", size: 11 },
          bodyFont: { weight: "bold", size: 12 },
          callbacks: {
            title: (items) => {
              const point = series.points[items[0]?.dataIndex];
              if (!point) return "";
              const day = String(point.getDate()).padStart(2, "0");
              const month = String(point.getMonth() + 1).padStart(2, "0");
              const hours = String(point.getHours()).padStart(2, "0");
              const minutes = String(point.getMinutes()).padStart(2, "0");
              return `${day}/${month} ${hours}:${minutes}`;
            },
            label: (item) =>
              `${t(item.dataset.label)}: ${item.formattedValue} kWh`,
          },
        },
        annotation: { annotations },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: axisMax,
          title: { display: true, text: t("Energy kWh"), color: "#5c5c5c" },
          ticks: { color: "#5c5c5c" },
          grid: { color: "#ececec" },
        },
        x: {
          ticks: {
            color: "#5c5c5c",
            autoSkip: false,
            maxRotation: 0,
            callback: (value, index) => {
              const point = series.points[index];
              if (!point || point.getMinutes() !== 0) return "";
              const hours = point.getHours();
              if (hours === 0) {
                const day = String(point.getDate()).padStart(2, "0");
                const month = String(point.getMonth() + 1).padStart(2, "0");
                return `${day}/${month}`;
              }
              if (hours % hourStep !== 0) return "";
              return `${String(hours).padStart(2, "0")}:00`;
            },
          },
          grid: { display: false },
        },
      },
    };

    return { data: { labels: series.labels, datasets }, options };
  }, [series, datasets, chartWidth, t, locale]);

  return (
    <div className="mb-6 flex min-h-128 min-w-0 flex-col overflow-hidden rounded-2xl border border-brand-gray-border bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-2xl font-bold text-brand-gray-dark">{t(title)}</h3>
        <div className="flex items-center gap-3">
          <span className="text-sm text-brand-gray-medium">
            {t("select period")}
          </span>
          <DateRangePicker
            startDate={rangeStart}
            endDate={rangeEnd}
            onChange={setDateRange}
            includeDates={hasData ? availableDates : []}
          />
        </div>
      </div>

      <div
        ref={chartWrapperRef}
        className="relative mt-4 min-h-64 min-w-0 flex-1"
      >
        {resolving ? (
          <ChartLoading />
        ) : !hasData || !chart ? (
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-brand-gray-medium">
            {t("No energy data available yet.")}
          </div>
        ) : (
          <Line data={chart.data} options={chart.options} />
        )}
      </div>

      {!resolving && chart && (
        <div className="mt-4 flex min-w-0 flex-wrap justify-center gap-2 sm:gap-3">
          {datasets.map((dataset) => (
            <button
              key={dataset.key}
              type="button"
              onClick={() =>
                setVisible((prev) => ({
                  ...prev,
                  [dataset.key]: !prev[dataset.key],
                }))
              }
              style={{ borderColor: `${dataset.borderColor}4D` }}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                visible[dataset.key]
                  ? "bg-brand-gray-lighter text-brand-gray-medium"
                  : "bg-white text-brand-gray-medium/50"
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: dataset.borderColor }}
              />
              {t(dataset.label)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
