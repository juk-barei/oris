import { useRef } from 'react';
import { Download } from 'lucide-react';
import { Button, buttonVariants } from '@/components/atom';
import { useLanguage } from '@/i18n';
import { downloadFile } from '@/lib/download';
import {
  buildExportFilename,
  EXPORT_MIME_TYPES,
  toSimulationCsv,
  toSimulationJson,
  type ExportFormat,
} from '@/lib/simulation/export';
import type { GameVariant, SimulationResult } from '@/lib/simulation/types';

export interface ExportMenuProps {
  result: SimulationResult;
  variant: GameVariant;
  gameName?: string;
}

export function ExportMenu({ result, variant, gameName }: ExportMenuProps) {
  const { dict } = useLanguage();
  const text = dict.simulationExport;
  const menuRef = useRef<HTMLDetailsElement>(null);

  const handleExport = (format: ExportFormat) => {
    const content =
      format === 'csv'
        ? toSimulationCsv(result)
        : toSimulationJson(result, { variant, gameName });

    downloadFile(
      buildExportFilename(result, format, gameName),
      EXPORT_MIME_TYPES[format],
      content,
    );

    if (menuRef.current) menuRef.current.open = false;
  };

  return (
    <details ref={menuRef} className="relative">
      <summary
        className={buttonVariants({
          variant: 'outline',
          className: 'cursor-pointer list-none text-xs font-semibold',
        })}
      >
        <Download aria-hidden="true" className="h-3.5 w-3.5" />
        {text.exportData}
      </summary>
      <div
        role="group"
        aria-label={text.exportData}
        className="absolute right-0 z-10 mt-1 flex w-40 flex-col rounded-sm border border-line-strong bg-surface p-1"
      >
        <Button
          type="button"
          variant="ghost"
          className="justify-start text-xs"
          onClick={() => handleExport('csv')}
        >
          {text.csv}
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="justify-start text-xs"
          onClick={() => handleExport('json')}
        >
          {text.json}
        </Button>
      </div>
    </details>
  );
}

export default ExportMenu;
