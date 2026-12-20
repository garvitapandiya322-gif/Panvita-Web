interface Props {
  label: string
}

export default function WinnerBadge({ label }: Props) {
  return (
    <span className="ml-1.5 inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
      {label}
    </span>
  )
}
