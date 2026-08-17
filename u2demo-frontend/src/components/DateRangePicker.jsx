import { forwardRef, useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'

function formatDate(date) {
  if (!date) return '—'
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${day}/${month}/${date.getFullYear()}`
}

const PillInput = forwardRef(function PillInput({ startDate, endDate, onClick }, ref) {
  return (
    <button
      type="button"
      ref={ref}
      onClick={onClick}
      className="cursor-pointer rounded-md bg-brand-gray-dark px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#464646] active:bg-[#1b1b1b]"
    >
      {formatDate(startDate)} to {formatDate(endDate)}
    </button>
  )
})

export default function DateRangePicker({ startDate, endDate, onChange, includeDates }) {
  const [isOpen, setIsOpen] = useState(false)

  function handleChange(update) {
    onChange(update)
    if (update[0] && update[1]) {
      setIsOpen(false)
    }
  }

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
      customInput={<PillInput startDate={startDate} endDate={endDate} />}
    />
  )
}
