import { forwardRef, useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useFormatters } from '../i18n/format.js'

const PillInput = forwardRef(function PillInput({ label, onClick }, ref) {
  return (
    <button
      type="button"
      ref={ref}
      onClick={onClick}
      className="cursor-pointer rounded-md bg-brand-gray-dark px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#464646] active:bg-[#1b1b1b]"
    >
      {label}
    </button>
  )
})

export default function DateRangePicker({ startDate, endDate, onChange, includeDates }) {
  const { t } = useLanguage()
  const { formatDate } = useFormatters()
  const [isOpen, setIsOpen] = useState(false)

  function handleChange(update) {
    onChange(update)
    if (update[0] && update[1]) {
      setIsOpen(false)
    }
  }

  const label = `${formatDate(startDate)} ${t('to')} ${formatDate(endDate)}`

  return (
    <DatePicker
      selectsRange
      open={isOpen}
      onInputClick={() => setIsOpen((prev) => !prev)}
      onClickOutside={() => setIsOpen(false)}
      startDate={startDate}
      endDate={endDate}
      onChange={handleChange}
      includeDates={includeDates}
      customInput={<PillInput label={label} />}
    />
  )
}
