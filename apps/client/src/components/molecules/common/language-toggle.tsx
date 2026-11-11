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
        "inline-flex items-center rounded-sm border border-gray-200 bg-gray-100 p-1",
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
            ? "bg-white text-primary"
            : "text-gray-500 hover:text-gray-800"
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
            ? "bg-white text-primary"
            : "text-gray-500 hover:text-gray-800"
        )}
      >
        ខ្មែរ
      </Button>
    </div>
  )
}

export { LanguageToggle }
