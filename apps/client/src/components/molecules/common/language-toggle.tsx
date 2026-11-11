import type { SupportedLanguage } from "@/i18n"
import { cn } from "cn"
import { Button } from "@/components/atom"

export type LanguageToggleProps = {
  language: SupportedLanguage
  onLanguageChange: (lang: SupportedLanguage) => void
  className?: string
}

function LanguageToggle({ language, onLanguageChange, className }: LanguageToggleProps) {
  return (
    <div
      role="group"
      aria-label="Language selection"
      className={cn(
        "inline-flex items-center rounded-sm border border-line bg-subtle p-1",
        className
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => onLanguageChange("en")}
        aria-pressed={language === "en"}
        className={cn(
          "rounded-sm px-2.5 py-1 text-xs font-semibold",
          language === "en"
            ? "bg-surface text-action"
            : "text-ink-muted hover:text-ink"
        )}
      >
        EN
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => onLanguageChange("km")}
        aria-pressed={language === "km"}
        className={cn(
          "rounded-sm px-2.5 py-1 text-xs font-semibold",
          language === "km"
            ? "bg-surface text-action"
            : "text-ink-muted hover:text-ink"
        )}
      >
        ខ្មែរ
      </Button>
    </div>
  )
}

export { LanguageToggle }
