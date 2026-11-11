import { Delete } from "lucide-react"
import { Button } from "@/components/atom/common/button"

type NumericKeypadProps = {
  value: number
  onChange: (value: number) => void
  maxLength?: number
}

export function NumericKeypad({ value, onChange, maxLength = 6 }: NumericKeypadProps) {
  const handleDigit = (num: number) => {
    const next = parseInt(`${value === 0 ? "" : value}${num}`)
    if (next.toString().length <= maxLength) {
      onChange(next)
    }
  }

  const handleClear = () => onChange(0)

  const handleBackspace = () => {
    const str = value.toString()
    if (str.length <= 1) {
      onChange(0)
    } else {
      onChange(parseInt(str.slice(0, -1)))
    }
  }

  return (
    <div className="rounded-sm border border-line bg-surface p-2.5 lg:p-4">
      <div className="grid grid-cols-3 gap-2 lg:gap-3">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <Button
            key={num}
            type="button"
            variant="ghost"
            className="flex h-13 items-center justify-center rounded-sm bg-action-soft py-3 text-[20px] font-bold text-ink hover:bg-action-soft-strong"
            onClick={() => handleDigit(num)}
          >
            {num}
          </Button>
        ))}
        <Button
          type="button"
          variant="ghost"
          className="flex h-13 items-center justify-center rounded-sm bg-negative-soft py-3 text-[18px] font-bold text-negative hover:bg-negative-line"
          onClick={handleClear}
        >
          C
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="flex h-13 items-center justify-center rounded-sm bg-action-soft py-3 text-[20px] font-bold text-ink hover:bg-action-soft-strong"
          onClick={() => handleDigit(0)}
        >
          0
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="flex h-13 items-center justify-center rounded-sm bg-action-soft-strong py-3 text-ink hover:bg-action-line"
          onClick={handleBackspace}
          aria-label="Backspace"
        >
          <Delete className="h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
