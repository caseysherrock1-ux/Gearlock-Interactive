import { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import iconImg from '../assets/canva/7e5abc3f43bbc2f6145d296b40aeff63.png';
import emblemImg from '../assets/canva/eae54737b179886f071d605c287858e8.png';
import {
  DISCORD_ICON_SVG,
  GEARLOCK_CONTENT,
  GEARLOCK_NAV_ITEMS,
  GEARLOCK_SOCIALS,
  GearlockPageId,
  TIKTOK_ICON_SVG,
  X_ICON_SVG,
} from '../data/gearlockSite';

interface GearlockPreviewProps {
  activePage: GearlockPageId;
  onSelectPage: (page: GearlockPageId) => void;
}

export default function GearlockPreview({ activePage, onSelectPage }: GearlockPreviewProps) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isMobile = viewportMode === 'mobile';

  const handleNavClick = (pageId: GearlockPageId) => {
    onSelectPage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <span className="font-medium text-slate-900">Copied Canvas Preview</span>
          <span aria-hidden="true">·</span>
          <span>5 pages extracted from gearlockinteractive.my.canva.site</span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          <button
            type="button"
            onClick={() => setViewportMode('desktop')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              viewportMode === 'desktop'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            Desktop
          </button>
          <button
            type="button"
            onClick={() => setViewportMode('mobile')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              viewportMode === 'mobile'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            Mobile
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <div
          className={`w-full overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 ${
            isMobile ? 'max-w-[400px]' : 'max-w-[1366px]'
          }`}
        >
          {/* Copied Canva Site Header */}
          <header className="bg-[#222c36] text-white">
            <div
              className={`mx-auto flex items-center justify-between gap-6 ${
                isMobile ? 'flex-wrap px-4 py-3' : 'px-6 py-3 min-h-[112px]'
              }`}
            >
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className="inline-flex shrink-0 cursor-pointer items-center rounded-2xl transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f87204]"
                aria-label="Gearlock Interactive Home"
              >
                <img
                  src={iconImg}
                  alt="Gearlock Interactive Logo"
                  referrerPolicy="no-referrer"
                  className={isMobile ? 'h-14 w-14 object-contain' : 'h-[92px] w-[96px] object-contain'}
                />
              </button>

              {isMobile && (
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className="font-bree rounded-lg border border-white/25 px-3 py-1.5 text-sm text-white cursor-pointer"
                  aria-expanded={mobileMenuOpen}
                >
                  {mobileMenuOpen ? 'Close' : 'Menu'}
                </button>
              )}

              <nav
                aria-label="Copied Site Navigation"
                className={`${
                  isMobile
                    ? mobileMenuOpen
                      ? 'flex w-full flex-col gap-2 border-t border-white/15 pt-3'
                      : 'hidden'
                    : 'flex flex-wrap items-center justify-center gap-7'
                }`}
              >
                {GEARLOCK_NAV_ITEMS.map((item) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`font-bree whitespace-nowrap shrink-0 cursor-pointer border-b-2 px-1 py-1 text-left transition-colors ${
                        isMobile ? 'text-xl' : 'text-[24px]'
                      } ${
                        isActive
                          ? 'border-[#f87204] text-white'
                          : 'border-transparent text-white/95 hover:border-[#f87204]/70 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className="flex shrink-0 items-center gap-5">
                <a
                  href={GEARLOCK_SOCIALS[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={GEARLOCK_SOCIALS[0].ariaLabel}
                  className="inline-flex h-11 w-11 items-center justify-center text-white transition-transform hover:-translate-y-0.5 hover:opacity-85"
                  dangerouslySetInnerHTML={{ __html: X_ICON_SVG }}
                />
                <a
                  href={GEARLOCK_SOCIALS[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={GEARLOCK_SOCIALS[1].ariaLabel}
                  className="inline-flex h-11 w-11 items-center justify-center text-white transition-transform hover:-translate-y-0.5 hover:opacity-85"
                  dangerouslySetInnerHTML={{ __html: DISCORD_ICON_SVG }}
                />
                <a
                  href={GEARLOCK_SOCIALS[2].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={GEARLOCK_SOCIALS[2].ariaLabel}
                  className="inline-flex h-11 w-11 items-center justify-center transition-transform hover:-translate-y-0.5 hover:opacity-85"
                  dangerouslySetInnerHTML={{ __html: TIKTOK_ICON_SVG }}
                />
              </div>
            </div>
          </header>

          {/* Copied Canva Site Body */}
          <main
            className={`flex min-h-[540px] flex-col justify-center bg-white ${
              isMobile ? 'px-5 py-10' : 'px-10 py-14'
            }`}
          >
            {activePage === 'home' && (
              <div>
                <div
                  className={`mx-auto grid max-w-[1200px] items-center gap-8 ${
                    isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-[1fr_auto_1fr]'
                  }`}
                >
                  <h1 className="font-instrument text-center text-[32px] leading-tight text-[#222c36] text-balance lg:text-[38px]">
                    {GEARLOCK_CONTENT.studioTagline}
                  </h1>

                  <div className="flex justify-center">
                    <img
                      src={emblemImg}
                      alt="Gearlock Interactive"
                      referrerPolicy="no-referrer"
                      className={isMobile ? 'w-56 h-auto' : 'w-[320px] h-auto'}
                    />
                  </div>

                  {!isMobile && (
                    <p
                      className="font-instrument hidden text-center text-[38px] leading-tight text-[#222c36] text-balance lg:block"
                      aria-hidden="true"
                    >
                      {GEARLOCK_CONTENT.studioTagline}
                    </p>
                  )}
                </div>

                <div className="mt-10 flex justify-center">
                  <a
                    href={GEARLOCK_CONTENT.discordButtonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bitter inline-flex min-h-[68px] items-center justify-center rounded-full bg-[#f87204] px-9 py-4 text-center text-2xl font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#df6400] sm:min-w-[360px] sm:text-[32px]"
                  >
                    {GEARLOCK_CONTENT.discordButtonText}
                  </a>
                </div>
              </div>
            )}

            {activePage === 'games' && (
              <h1
                className={`mx-auto max-w-[1100px] text-center font-bold leading-tight text-black text-balance ${
                  isMobile ? 'text-3xl' : 'text-5xl lg:text-[68px]'
                }`}
              >
                {GEARLOCK_CONTENT.gamesEmptyText}
              </h1>
            )}

            {activePage === 'blog' && (
              <h1
                className={`mx-auto max-w-[1100px] text-center font-bold leading-tight text-black text-balance ${
                  isMobile ? 'text-3xl' : 'text-5xl lg:text-[68px]'
                }`}
              >
                {GEARLOCK_CONTENT.blogEmptyText}
              </h1>
            )}

            {activePage === 'about' && (
              <p
                className={`mx-auto max-w-[1000px] text-center leading-relaxed text-black ${
                  isMobile ? 'text-lg' : 'text-2xl lg:text-[29px]'
                }`}
              >
                {GEARLOCK_CONTENT.aboutText}
              </p>
            )}

            {activePage === 'contact' && (
              <div className="mx-auto max-w-[1040px] text-center">
                <h1
                  className={`mb-6 font-bold text-black ${
                    isMobile ? 'text-2xl' : 'text-3xl lg:text-[42px]'
                  }`}
                >
                  {GEARLOCK_CONTENT.contactHeading}
                </h1>
                <p
                  className={`mb-8 leading-relaxed text-black ${
                    isMobile ? 'text-lg' : 'text-2xl lg:text-[28px]'
                  }`}
                >
                  {GEARLOCK_CONTENT.contactBody}
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href={GEARLOCK_SOCIALS[1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-lg bg-[#222c36] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#304254]"
                  >
                    Join Discord
                  </a>
                  <a
                    href={GEARLOCK_SOCIALS[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-lg bg-[#222c36] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#304254]"
                  >
                    Follow on X
                  </a>
                  <a
                    href={GEARLOCK_SOCIALS[2].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-lg bg-[#222c36] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#304254]"
                  >
                    Follow on TikTok
                  </a>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
