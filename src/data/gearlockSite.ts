import { GEARLOCK_EMBLEM_DATA_URI, GEARLOCK_ICON_DATA_URI } from './embeddedAssets';

export type GearlockPageId = 'home' | 'games' | 'blog' | 'about' | 'contact';

export interface GearlockNavItem {
  id: GearlockPageId;
  label: string;
  fileName: string;
  hash: string;
  legacyHash: string;
  title: string;
}

export const GEARLOCK_NAV_ITEMS: GearlockNavItem[] = [
  { id: 'home', label: 'Home', fileName: 'index.html', hash: '#home', legacyHash: '#page-0', title: 'Home' },
  { id: 'games', label: 'Games', fileName: 'games.html', hash: '#games', legacyHash: '#page-1', title: 'Games' },
  { id: 'blog', label: 'Blog', fileName: 'blog.html', hash: '#blog', legacyHash: '#page-2', title: 'Blog' },
  { id: 'about', label: 'About', fileName: 'about.html', hash: '#about', legacyHash: '#page-3', title: 'About' },
  { id: 'contact', label: 'Contact', fileName: 'contact.html', hash: '#contact-me', legacyHash: '#page-4', title: 'Contact Me' },
];

export const GEARLOCK_SOCIALS = [
  {
    name: 'X (Twitter)',
    url: 'https://x.com/GearlockGames',
    ariaLabel: 'Gearlock Interactive on X',
  },
  {
    name: 'Discord',
    url: 'https://discord.gg/dDHQFJtGaZ',
    ariaLabel: 'Join Gearlock Interactive Discord',
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@gearlock_interactive',
    ariaLabel: 'Gearlock Interactive on TikTok',
  },
] as const;

export const GEARLOCK_CONTENT = {
  studioTagline: 'Independent Game Studio Crafting The Future’s Entertainment',
  discordButtonText: 'Join Our Discord!',
  discordButtonUrl: 'https://discord.gg/GNrdpVBpsV',
  gamesEmptyText: 'There Is Currently No Video Games Check Back Later...',
  blogEmptyText: 'There Is Currently No Blogs Check Back Later...',
  aboutText:
    'Hello, I’m Gearlock Interactive, and I am an indie game dev from England. Currently, I don’t sell video games, but I put them on itch.io for you guys to play. On my journey so far, I have learnt Scratch, Unity, Unreal, and Godot, and I’m always happy to try new engines.',
  contactHeading: 'How You Contact Me',
  contactBody:
    'You can find me on most social media platforms. Feel free to join our Discord or tweet at me! Please only contact me outside of discord for business inquires, or other important issues.',
};

// Exact inline SVGs extracted from gearlockinteractive.my.canva.site with Canva recoloring applied
export const X_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200.6 205" width="32" height="32" aria-hidden="true" fill="currentColor"><path d="M119.4,86.82L194.09,0h-17.7l-64.85,75.38L59.74,0H0l78.33,114L0,205.04h17.7l68.49-79.61,54.7,79.61h59.74l-81.23-118.22h0ZM95.16,115l-7.94-11.35L24.08,13.32h27.19l50.96,72.89,7.94,11.35,66.24,94.75h-27.19l-54.06-77.32h0Z"/></svg>`;

export const DISCORD_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -0.1 533.6 395.3" width="38" height="28" aria-hidden="true"><path d="M294.188,668.641C294.25,668.664 294.305,668.711 294.336,668.773C307.125,687.59 313.441,708.816 311.078,733.25C311.07,733.352 311.016,733.445 310.93,733.508C301.246,740.625 291.863,744.945 282.609,747.809C282.461,747.852 282.301,747.801 282.211,747.672C280.074,744.699 278.133,741.559 276.43,738.266C276.332,738.07 276.422,737.84 276.621,737.762C279.707,736.598 282.641,735.203 285.461,733.555C285.684,733.426 285.699,733.105 285.492,732.953C284.895,732.508 284.301,732.039 283.734,731.574C283.625,731.488 283.484,731.469 283.363,731.527C265.047,739.992 244.984,739.992 226.449,731.527C226.328,731.473 226.184,731.492 226.082,731.578C225.516,732.043 224.922,732.508 224.328,732.953C224.125,733.105 224.141,733.426 224.363,733.555C227.184,735.172 230.117,736.598 233.199,737.766C233.398,737.844 233.492,738.07 233.395,738.266C231.73,741.566 229.789,744.703 227.609,747.676C227.516,747.801 227.359,747.852 227.211,747.809C218.004,744.945 208.621,740.625 198.934,733.508C198.852,733.445 198.797,733.348 198.785,733.246C196.812,712.109 200.836,690.707 215.516,668.77C215.551,668.711 215.605,668.664 215.668,668.641C222.891,665.32 230.633,662.879 238.719,661.488C238.867,661.465 239.016,661.531 239.09,661.664C240.09,663.434 241.234,665.703 242.004,667.559C250.531,666.258 259.191,666.258 267.895,667.559C268.668,665.742 269.77,663.434 270.766,661.664C270.84,661.527 270.988,661.461 271.137,661.488C279.23,662.887 286.969,665.324 294.188,668.641ZM236.164,720.375C241.832,720.375 246.34,715.25 246.34,708.957C246.43,702.711 241.875,697.543 236.164,697.543C230.492,697.543 225.984,702.664 225.984,708.957C225.984,715.25 230.582,720.375 236.164,720.375ZM273.793,720.375C279.508,720.375 283.969,715.25 283.969,708.957C284.059,702.711 279.508,697.543 273.793,697.543C268.125,697.543 263.613,702.664 263.613,708.957C263.613,715.25 268.211,720.375 273.793,720.375Z" fill="currentColor" transform="matrix(1,0,0,1,-603,-11856) matrix(1,0,0,2.973269,0,-9619.684954) matrix(4.575415,0,0,1.53885,-303.465051,6205.009902)"/></svg>`;

export const TIKTOK_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 225.2 225.2" width="38" height="38" aria-hidden="true"><circle cx="112.62" cy="112.62" r="112.62" fill="#222c36"/><path d="M97.67,96.52v-6.11c-2.05-.28-4.13-.45-6.25-.45-25.57,0-46.37,20.8-46.37,46.37,0,15.69,7.84,29.57,19.8,37.97-7.72-8.29-12.3-19.39-12.3-31.58,0-25.2,20.06-45.62,45.12-46.2Z" fill="#ffffff"/><path d="M98.76,164.03c11.41,0,20.85-9.21,21.27-20.51l.1-100.83h18.28s-.03-.14-.03-.14c-.38-2.07-.59-4.21-.59-6.39h-25.19l-.04,100.97c-.42,11.31-9.73,20.38-21.14,20.38-3.55,0-6.88-.89-9.82-2.43,3.85,5.33,10.1,8.96,17.17,8.96Z" fill="#ffffff"/><path d="M172.85,77.11v-5.92c-7.04,0-13.59-2.09-19.09-5.68,4.89,5.62,11.54,9.98,19.09,11.59Z" fill="#ffffff"/><path d="M153.76,65.52c-5.36-6.16-8.62-14.19-8.62-22.98h-6.86c1.78,9.6,7.59,17.84,15.48,22.98Z" fill="#222c36"/><path d="M91.42,114.95c-11.68,0-21.32,9.69-21.32,21.37,0,8.13,4.75,15.2,11.49,18.75-2.51-3.48-4.01-7.74-4.01-12.35,0-11.68,9.5-21.18,21.18-21.18,2.18,0,4.27.36,6.25.98v-25.72c-2.05-.28-4.13-.45-6.25-.45-.37,0-.73.02-1.09.03h-.1s-.07,19.47-.07,19.47c-1.98-.62-3.9-.89-6.08-.89Z" fill="#222c36"/><path d="M172.85,76.81l-.12-.02v19.45c-13.07,0-25.21-4.3-35.09-11.39v51.47c0,25.57-20.65,46.24-46.22,46.24-9.88,0-19.04-2.99-26.58-8.28,8.47,9.09,20.54,14.8,33.92,14.8,25.57,0,46.37-20.8,46.37-46.37v-51.2c9.88,7.09,21.99,11.27,35.05,11.27v-25.19c-2.52,0-4.97-.27-7.34-.78Z" fill="#222c36"/><path d="M137.79,136.32v-51.2c9.88,7.09,21.99,11.27,35.05,11.27v-19.58c-7.55-1.62-14.19-5.67-19.09-11.29-7.89-5.15-13.59-13.38-15.37-22.98h-18.45l-.04,100.97c-.42,11.31-9.73,20.38-21.14,20.38-7.07,0-13.32-3.49-17.17-8.83-6.74-3.55-11.35-10.61-11.35-18.75,0-11.68,9.5-21.18,21.18-21.18,2.18,0,4.27.36,6.25.98v-19.75c-25.07.59-45.28,21.14-45.28,46.35,0,12.19,4.74,23.29,12.45,31.58,7.53,5.29,16.69,8.4,26.58,8.4,25.57,0,46.37-20.8,46.37-46.37Z" fill="#ffffff"/></svg>`;

const SHARED_CSS = `
    :root {
      --gl-navy: #222c36;
      --gl-navy-hover: #304254;
      --gl-orange: #f87204;
      --gl-orange-hover: #df6400;
      --gl-bg: #ffffff;
      --gl-ink: #222c36;
      --gl-black: #000000;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      background-color: var(--gl-bg);
      color: var(--gl-ink);
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      min-height: 100vh;
      -webkit-font-smoothing: antialiased;
    }

    .site-shell {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: var(--gl-bg);
    }

    /* Top Header */
    .site-header {
      background-color: var(--gl-navy);
      width: 100%;
      position: sticky;
      top: 0;
      z-index: 40;
    }

    .header-inner {
      max-width: 1366px;
      margin: 0 auto;
      padding: 12px 24px;
      min-height: 112px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }

    .brand-link {
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      flex-shrink: 0;
      border-radius: 16px;
      transition: transform 0.18s ease;
    }

    .brand-link:hover {
      transform: scale(1.03);
    }

    .brand-logo {
      width: 96px;
      height: 92px;
      object-fit: contain;
      display: block;
    }

    .main-nav {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 28px;
      flex-wrap: wrap;
    }

    .nav-link {
      font-family: 'Bree Serif', Georgia, serif;
      font-size: 24px;
      line-height: 1.2;
      color: #ffffff;
      text-decoration: none;
      padding: 6px 4px;
      border-bottom: 2px solid transparent;
      transition: opacity 0.16s ease, border-color 0.16s ease;
      cursor: pointer;
      background: transparent;
      border-top: 0;
      border-left: 0;
      border-right: 0;
      white-space: nowrap;
    }

    .nav-link:hover,
    .nav-link[aria-current="page"] {
      border-bottom-color: var(--gl-orange);
    }

    .social-group {
      display: flex;
      align-items: center;
      gap: 22px;
      flex-shrink: 0;
    }

    .social-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      text-decoration: none;
      transition: transform 0.16s ease, opacity 0.16s ease;
      width: 44px;
      height: 44px;
    }

    .social-link:hover {
      transform: translateY(-2px);
      opacity: 0.88;
    }

    .mobile-menu-btn {
      display: none;
      background: transparent;
      border: 1px solid rgba(255, 255, 255, 0.25);
      color: #ffffff;
      border-radius: 8px;
      padding: 8px 12px;
      font-family: 'Bree Serif', Georgia, serif;
      font-size: 16px;
      cursor: pointer;
    }

    /* Main Content Canvas */
    .page-main {
      flex: 1;
      max-width: 1366px;
      width: 100%;
      margin: 0 auto;
      padding: 40px 28px 64px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .page-section {
      display: none;
      width: 100%;
    }

    .page-section.is-active {
      display: block;
    }

    /* Home Layout */
    .home-hero-grid {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 32px;
      max-width: 1240px;
      margin: 0 auto;
    }

    .hero-tagline {
      font-family: 'Instrument Serif', Georgia, serif;
      font-size: clamp(28px, 2.7vw, 38px);
      line-height: 1.25;
      color: var(--gl-navy);
      text-align: center;
      font-weight: 400;
      margin: 0;
      text-wrap: balance;
    }

    .hero-emblem-wrap {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .hero-emblem {
      width: min(336px, 72vw);
      height: auto;
      display: block;
    }

    .home-cta-wrap {
      display: flex;
      justify-content: center;
      margin-top: 38px;
    }

    .discord-cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: min(370px, 90vw);
      min-height: 68px;
      padding: 16px 36px;
      background-color: var(--gl-orange);
      color: #ffffff;
      font-family: 'Bitter', Georgia, serif;
      font-size: clamp(22px, 2.3vw, 32px);
      font-weight: 700;
      text-decoration: none;
      border-radius: 9999px;
      transition: background-color 0.16s ease, transform 0.16s ease;
    }

    .discord-cta:hover {
      background-color: var(--gl-orange-hover);
      transform: translateY(-2px);
    }

    /* Games & Blog Empty Notice */
    .notice-heading {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: clamp(32px, 5vw, 72px);
      line-height: 1.15;
      font-weight: 700;
      color: var(--gl-black);
      text-align: center;
      max-width: 1120px;
      margin: 48px auto;
      text-wrap: balance;
    }

    /* About */
    .about-copy {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: clamp(20px, 2.2vw, 29px);
      line-height: 1.5;
      color: var(--gl-black);
      text-align: center;
      max-width: 1020px;
      margin: 36px auto;
    }

    /* Contact */
    .contact-wrap {
      max-width: 1080px;
      margin: 24px auto;
      text-align: center;
    }

    .contact-heading {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: clamp(28px, 3.2vw, 42px);
      font-weight: 700;
      color: var(--gl-black);
      margin: 0 0 24px;
    }

    .contact-copy {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: clamp(20px, 2.1vw, 29px);
      line-height: 1.5;
      color: var(--gl-black);
      margin: 0 auto 36px;
    }

    .contact-links {
      display: flex;
      justify-content: center;
      gap: 16px;
      flex-wrap: wrap;
    }

    .contact-btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 12px 24px;
      border-radius: 10px;
      background-color: var(--gl-navy);
      color: #ffffff;
      text-decoration: none;
      font-weight: 600;
      font-size: 16px;
      transition: background-color 0.16s ease;
    }

    .contact-btn:hover {
      background-color: var(--gl-navy-hover);
    }

    @media (max-width: 960px) {
      .home-hero-grid {
        grid-template-columns: 1fr;
        gap: 24px;
      }

      .hero-tagline-right {
        display: none;
      }
    }

    @media (max-width: 820px) {
      .header-inner {
        flex-wrap: wrap;
        min-height: 84px;
        padding: 12px 16px;
      }

      .brand-logo {
        width: 64px;
        height: 62px;
      }

      .mobile-menu-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      .main-nav {
        display: none;
        width: 100%;
        flex-direction: column;
        align-items: stretch;
        gap: 8px;
        padding-top: 12px;
        border-top: 1px solid rgba(255, 255, 255, 0.14);
      }

      .main-nav.is-open {
        display: flex;
      }

      .nav-link {
        font-size: 20px;
        text-align: left;
        padding: 8px 4px;
      }

      .social-group {
        gap: 12px;
      }
    }
`;

export interface HtmlExportOptions {
  embedAssets: boolean;
}

function getAssetPaths(embedAssets: boolean) {
  return {
    iconSrc: embedAssets ? GEARLOCK_ICON_DATA_URI : 'assets/gearlock-icon.png',
    emblemSrc: embedAssets ? GEARLOCK_EMBLEM_DATA_URI : 'assets/gearlock-emblem.png',
  };
}

function renderHeaderHtml(options: {
  mode: 'single' | 'multi';
  activePage: GearlockPageId;
  iconSrc: string;
}) {
  const navLinks = GEARLOCK_NAV_ITEMS.map((item) => {
    const href = options.mode === 'single' ? item.hash : item.fileName;
    const isCurrent = item.id === options.activePage ? ' aria-current="page"' : '';
    const dataAttr = options.mode === 'single' ? ` data-page="${item.id}"` : '';
    return `          <a class="nav-link" href="${href}"${dataAttr}${isCurrent}>${item.label}</a>`;
  }).join('\n');

  const homeHref = options.mode === 'single' ? '#home' : 'index.html';

  return `    <header class="site-header">
      <div class="header-inner">
        <a class="brand-link" href="${homeHref}"${options.mode === 'single' ? ' data-page="home"' : ''} aria-label="Gearlock Interactive Home">
          <img class="brand-logo" src="${options.iconSrc}" alt="Gearlock Interactive Logo" />
        </a>

        <button class="mobile-menu-btn" type="button" aria-expanded="false" aria-controls="primary-nav" onclick="toggleMobileNav(this)">
          Menu
        </button>

        <nav id="primary-nav" class="main-nav" aria-label="Primary Navigation">
${navLinks}
        </nav>

        <div class="social-group">
          <a class="social-link" href="${GEARLOCK_SOCIALS[0].url}" target="_blank" rel="noopener noreferrer" aria-label="${GEARLOCK_SOCIALS[0].ariaLabel}">
            ${X_ICON_SVG}
          </a>
          <a class="social-link" href="${GEARLOCK_SOCIALS[1].url}" target="_blank" rel="noopener noreferrer" aria-label="${GEARLOCK_SOCIALS[1].ariaLabel}">
            ${DISCORD_ICON_SVG}
          </a>
          <a class="social-link" href="${GEARLOCK_SOCIALS[2].url}" target="_blank" rel="noopener noreferrer" aria-label="${GEARLOCK_SOCIALS[2].ariaLabel}">
            ${TIKTOK_ICON_SVG}
          </a>
        </div>
      </div>
    </header>`;
}

function renderSectionMarkup(pageId: GearlockPageId, emblemSrc: string, active: boolean): string {
  const activeClass = active ? ' is-active' : '';
  switch (pageId) {
    case 'home':
      return `      <section id="home" class="page-section${activeClass}" data-section="home">
        <div class="home-hero-grid">
          <h1 class="hero-tagline">${GEARLOCK_CONTENT.studioTagline}</h1>
          <div class="hero-emblem-wrap">
            <img class="hero-emblem" src="${emblemSrc}" alt="Gearlock Interactive" />
          </div>
          <p class="hero-tagline hero-tagline-right" aria-hidden="true">${GEARLOCK_CONTENT.studioTagline}</p>
        </div>
        <div class="home-cta-wrap">
          <a class="discord-cta" href="${GEARLOCK_CONTENT.discordButtonUrl}" target="_blank" rel="noopener noreferrer">${GEARLOCK_CONTENT.discordButtonText}</a>
        </div>
      </section>`;
    case 'games':
      return `      <section id="games" class="page-section${activeClass}" data-section="games">
        <h1 class="notice-heading">${GEARLOCK_CONTENT.gamesEmptyText}</h1>
      </section>`;
    case 'blog':
      return `      <section id="blog" class="page-section${activeClass}" data-section="blog">
        <h1 class="notice-heading">${GEARLOCK_CONTENT.blogEmptyText}</h1>
      </section>`;
    case 'about':
      return `      <section id="about" class="page-section${activeClass}" data-section="about">
        <p class="about-copy">${GEARLOCK_CONTENT.aboutText}</p>
      </section>`;
    case 'contact':
      return `      <section id="contact-me" class="page-section${activeClass}" data-section="contact">
        <div class="contact-wrap">
          <h1 class="contact-heading">${GEARLOCK_CONTENT.contactHeading}</h1>
          <p class="contact-copy">${GEARLOCK_CONTENT.contactBody}</p>
          <div class="contact-links">
            <a class="contact-btn" href="${GEARLOCK_SOCIALS[1].url}" target="_blank" rel="noopener noreferrer">Join Discord</a>
            <a class="contact-btn" href="${GEARLOCK_SOCIALS[0].url}" target="_blank" rel="noopener noreferrer">Follow on X</a>
            <a class="contact-btn" href="${GEARLOCK_SOCIALS[2].url}" target="_blank" rel="noopener noreferrer">Follow on TikTok</a>
          </div>
        </div>
      </section>`;
  }
}

export function generateSingleFileHtml({ embedAssets }: HtmlExportOptions): string {
  const { iconSrc, emblemSrc } = getAssetPaths(embedAssets);

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Gearlock Interactive</title>
  <meta name="description" content="Gearlock Interactive — Independent Game Studio Crafting The Future's Entertainment." />
  <link rel="icon" type="image/png" href="${iconSrc}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bitter:wght@700&family=Bree+Serif&family=Instrument+Serif&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>${SHARED_CSS}
  </style>
</head>
<body>
  <div class="site-shell">
${renderHeaderHtml({ mode: 'single', activePage: 'home', iconSrc })}

    <main class="page-main">
${renderSectionMarkup('home', emblemSrc, true)}
${renderSectionMarkup('games', emblemSrc, false)}
${renderSectionMarkup('blog', emblemSrc, false)}
${renderSectionMarkup('about', emblemSrc, false)}
${renderSectionMarkup('contact', emblemSrc, false)}
    </main>
  </div>

  <script>
    (function () {
      var hashMap = {
        '#home': 'home',
        '#page-0': 'home',
        '#games': 'games',
        '#page-1': 'games',
        '#blog': 'blog',
        '#page-2': 'blog',
        '#about': 'about',
        '#page-3': 'about',
        '#contact': 'contact',
        '#contact-me': 'contact',
        '#page-4': 'contact'
      };

      var titleMap = {
        home: 'Home — Gearlock Interactive',
        games: 'Games — Gearlock Interactive',
        blog: 'Blog — Gearlock Interactive',
        about: 'About — Gearlock Interactive',
        contact: 'Contact Me — Gearlock Interactive'
      };

      function activatePage(pageId) {
        if (!titleMap[pageId]) pageId = 'home';
        var sections = document.querySelectorAll('[data-section]');
        for (var i = 0; i < sections.length; i++) {
          sections[i].classList.toggle('is-active', sections[i].getAttribute('data-section') === pageId);
        }
        var navLinks = document.querySelectorAll('.nav-link[data-page]');
        for (var j = 0; j < navLinks.length; j++) {
          if (navLinks[j].getAttribute('data-page') === pageId) {
            navLinks[j].setAttribute('aria-current', 'page');
          } else {
            navLinks[j].removeAttribute('aria-current');
          }
        }
        document.title = titleMap[pageId];
        var nav = document.getElementById('primary-nav');
        var btn = document.querySelector('.mobile-menu-btn');
        if (nav && nav.classList.contains('is-open')) {
          nav.classList.remove('is-open');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      }

      function syncFromHash() {
        var pageId = hashMap[window.location.hash] || 'home';
        activatePage(pageId);
      }

      window.toggleMobileNav = function (btn) {
        var nav = document.getElementById('primary-nav');
        if (!nav) return;
        var isOpen = nav.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      };

      window.addEventListener('hashchange', syncFromHash);
      syncFromHash();
    })();
  </script>
</body>
</html>
`;
}

export function generateMultiPageHtml(pageId: GearlockPageId, { embedAssets }: HtmlExportOptions): string {
  const { iconSrc, emblemSrc } = getAssetPaths(embedAssets);
  const pageMeta = GEARLOCK_NAV_ITEMS.find((p) => p.id === pageId) || GEARLOCK_NAV_ITEMS[0];

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${pageMeta.title} — Gearlock Interactive</title>
  <meta name="description" content="Gearlock Interactive — Independent Game Studio Crafting The Future's Entertainment." />
  <link rel="icon" type="image/png" href="${iconSrc}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bitter:wght@700&family=Bree+Serif&family=Instrument+Serif&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>${SHARED_CSS}
  </style>
</head>
<body>
  <div class="site-shell">
${renderHeaderHtml({ mode: 'multi', activePage: pageId, iconSrc })}

    <main class="page-main">
${renderSectionMarkup(pageId, emblemSrc, true)}
    </main>
  </div>

  <script>
    function toggleMobileNav(btn) {
      var nav = document.getElementById('primary-nav');
      if (!nav) return;
      var isOpen = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
  </script>
</body>
</html>
`;
}
