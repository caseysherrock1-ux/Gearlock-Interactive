/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Download } from 'lucide-react';
import GearlockPreview from './components/GearlockPreview';
import HtmlExporter, { triggerDownload } from './components/HtmlExporter';
import { GearlockPageId, generateSingleFileHtml } from './data/gearlockSite';

type WorkspaceView = 'preview' | 'single' | 'multi' | 'assets';

const WORKSPACE_TABS: { id: WorkspaceView; label: string }[] = [
  { id: 'preview', label: 'Site Preview' },
  { id: 'single', label: 'HTML Code' },
  { id: 'multi', label: 'Multi-Page Files' },
  { id: 'assets', label: 'Assets' },
];

export default function App() {
  const [view, setView] = useState<WorkspaceView>('preview');
  const [activeSitePage, setActiveSitePage] = useState<GearlockPageId>('home');

  const handleDownloadStandalone = () => {
    const html = generateSingleFileHtml({ embedAssets: true });
    triggerDownload('index.html', html);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-4">
          <button
            type="button"
            onClick={() => {
              setView('preview');
              setActiveSitePage('home');
            }}
            className="font-bree text-lg tracking-tight text-[#222c36] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Gearlock Interactive
          </button>

          <nav aria-label="Workspace Views" className="hidden md:flex items-center gap-6">
            {WORKSPACE_TABS.map((tab) => {
              const isActive = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={`border-b-2 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#f87204] text-slate-950'
                      : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadStandalone}
              className="inline-flex items-center gap-2 rounded-lg bg-[#222c36] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#304254] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download index.html
            </button>
          </div>
        </div>

        {/* Mobile navigation row */}
        <div className="flex items-center gap-4 overflow-x-auto border-t border-slate-100 px-6 py-2 md:hidden">
          {WORKSPACE_TABS.map((tab) => {
            const isActive = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className={`border-b-2 py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'border-[#f87204] text-slate-950' : 'border-transparent text-slate-600'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 py-6">
        {view === 'preview' ? (
          <GearlockPreview activePage={activeSitePage} onSelectPage={setActiveSitePage} />
        ) : (
          <HtmlExporter mode={view} />
        )}
      </main>
    </div>
  );
}
