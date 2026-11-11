import * as React from 'react';
import { Copy, Check } from 'lucide-react';
import { cn } from 'cn';
import { getTranslation } from '@/i18n';

export interface CopyButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  textToCopy: string;
  copiedLabel?: string;
  copyLabel?: string;
  showText?: boolean;
  size?: 'sm' | 'default';
  language?: 'km' | 'en';
  onCopied?: () => void;
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  textToCopy,
  copiedLabel,
  copyLabel,
  showText = false,
  size = 'default',
  language = 'en',
  onCopied,
  className,
  ...props
}) => {
  const dict = getTranslation(language);
  const resolvedCopyLabel = copyLabel ?? dict.common.copy;
  const resolvedCopiedLabel = copiedLabel ?? dict.common.copied;
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }

      setCopied(true);
      onCopied?.();
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const isSmall = size === 'sm';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? resolvedCopiedLabel : resolvedCopyLabel}
      title={copied ? resolvedCopiedLabel : resolvedCopyLabel}
      data-slot="copy-button"
      className={cn(
        'inline-flex items-center justify-center gap-1 rounded-sm border border-line-strong bg-surface text-ink-muted hover:bg-subtle hover:text-ink cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action',
        isSmall ? 'p-1 text-[10px]' : 'p-1.5 text-xs',
        copied && 'border-positive-line bg-positive-soft text-positive',
        className
      )}
      {...props}
    >
      {copied ? (
        <Check className={cn('shrink-0 text-positive', isSmall ? 'w-3 h-3' : 'w-3.5 h-3.5')} />
      ) : (
        <Copy className={cn('shrink-0 text-ink-subtle', isSmall ? 'w-3 h-3' : 'w-3.5 h-3.5')} />
      )}
      {showText && (
        <span className={cn('font-medium', copied && 'font-semibold text-positive')}>
          {copied ? resolvedCopiedLabel : resolvedCopyLabel}
        </span>
      )}
    </button>
  );
};

export default CopyButton;
