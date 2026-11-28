import { useMemo, useState } from 'react';
import { Check, Copy, Download, FileCode2, FolderArchive } from 'lucide-react';
import iconImg from '../assets/canva/7e5abc3f43bbc2f6145d296b40aeff63.png';
import emblemImg from '../assets/canva/eae54737b179886f071d605c287858e8.png';
import {
  GEARLOCK_NAV_ITEMS,
  GearlockPageId,
  generateMultiPageHtml,
  generateSingleFileHtml,
} from '../data/gearlockSite';

interface HtmlExporterProps {
  mode: 'single' | 'multi' | 'assets';
}

export function triggerDownload(filename: string, content: string, mime = 'text/html;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function triggerImageDownload(filename: string, src: string) {
  const a = document.createElement('a');
  a.href = src;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export default function HtmlExporter({ mode }: HtmlExporterProps) {
  const [embedAssets, setEmbedAssets] = useState(true);
  const [selectedFilePage, setSelectedFilePage] = useState<GearlockPageId>('home');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const htmlCode = useMemo(() => {
    if (mode === 'multi') {
      return generateMultiPageHtml(selectedFilePage, { embedAssets });
    }
    return generateSingleFileHtml({ embedAssets });
  }, [mode, selectedFilePage, embedAssets]);

  const activeFileName =
    mode === 'multi'
      ? GEARLOCK_NAV_ITEMS.find((p) => p.id === selectedFilePage)?.fileName || 'index.html'
      : 'index.html';

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback selection copy
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  if (mode === 'assets') {
    return (
      <div className="space-y-6">
        <div className="border-b border-slate-200 pb-4">
          <h2 className="text-xl font-semibold text-slate-900">Extracted Site Assets</h2>
          <p className="mt-1 text-sm text-slate-600">
            Both raster graphics are already embedded as Base64 inside the single-file{' '}
            <code className="font-mono-code text-xs text-slate-900">index.html</code>. Download them individually if
            you prefer uploading an <code className="font-mono-code text-xs text-slate-900">assets/</code> folder.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-slate-900">Header Icon & Favicon</h3>
                <span className="font-mono-code text-xs text-slate-500">327 × 310 PNG</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Save as <code className="font-mono-code text-xs text-slate-900">assets/gearlock-icon.png</code>
              </p>
              <div className="mt-5 flex h-44 items-center justify-center rounded-lg bg-[#222c36] p-6">
                <img src={iconImg} alt="Gearlock Icon" className="h-28 w-28 object-contain" />
              </div>
            </div>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => triggerImageDownload('gearlock-icon.png', iconImg)}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download gearlock-icon.png
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-slate-900">Hero Studio Emblem</h3>
                <span className="font-mono-code text-xs text-slate-500">410 × 529 PNG</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Save as <code className="font-mono-code text-xs text-slate-900">assets/gearlock-emblem.png</code>
              </p>
              <div className="mt-5 flex h-44 items-center justify-center rounded-lg border border-slate-200 bg-white p-4">
                <img src={emblemImg} alt="Gearlock Emblem" className="h-36 w-auto object-contain" />
              </div>
            </div>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => triggerImageDownload('gearlock-emblem.png', emblemImg)}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download gearlock-emblem.png
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {mode === 'single' ? 'Standalone Single-File HTML (index.html)' : 'Multi-Page HTML Files'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {mode === 'single'
              ? 'All 5 pages, responsive CSS, inline SVGs, and images combined into one upload-ready file.'
              : 'Separate HTML files linked together for traditional static hosting folders.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setEmbedAssets((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            <FolderArchive className="h-3.5 w-3.5" aria-hidden="true" />
            {embedAssets ? 'Images: Embedded Base64' : 'Images: Relative assets/ Paths'}
          </button>

          <button
            type="button"
            onClick={() => handleCopy(htmlCode, activeFileName)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-900 transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedKey === activeFileName ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                Copied HTML
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy HTML
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => triggerDownload(activeFileName, htmlCode)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#f87204] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#df6400] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download {activeFileName}
          </button>
        </div>
      </div>

      {mode === 'multi' && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {GEARLOCK_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedFilePage(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedFilePage === item.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                {item.fileName}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              GEARLOCK_NAV_ITEMS.forEach((item, idx) => {
                window.setTimeout(() => {
                  triggerDownload(item.fileName, generateMultiPageHtml(item.id, { embedAssets }));
                }, idx * 140);
              });
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download All 5 HTML Files
          </button>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 text-xs text-slate-400">
          <span className="font-mono-code text-slate-200">{activeFileName}</span>
          <span className="font-mono-code tabular-nums">
            {(new Blob([htmlCode]).size / 1024).toFixed(1)} KB · {htmlCode.split('\n').length} lines
          </span>
        </div>
        <textarea
          readOnly
          value={htmlCode}
          aria-label={`HTML source code for ${activeFileName}`}
          className="font-mono-code h-[560px] w-full resize-none bg-slate-950 p-4 text-xs leading-relaxed text-slate-200 focus:outline-none"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
