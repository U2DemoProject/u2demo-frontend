export default function InfoField({ label, value }) {
  return (
    <div>
      <p className="text-sm font-semibold text-brand-gray-medium">{label}</p>
      <p className="mt-1 text-base font-medium text-brand-gray-dark">{value}</p>
    </div>
  )
}
