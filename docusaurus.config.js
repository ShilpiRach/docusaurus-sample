// @ts-check

// Build-time knobs for negative and routing-variant tests:
//   DOCS_BASE_URL=/hello/       -> Builder should reject the deployment with the baseUrl message.
//   DOCS_TRAILING_SLASH=false   -> pages are emitted as `intro.html` instead of `intro/index.html`.
const trailingSlash =
  process.env.DOCS_TRAILING_SLASH === 'false'
    ? false
    : process.env.DOCS_TRAILING_SLASH === 'true'
      ? true
      : undefined;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Hello Docusaurus',
  tagline: 'Static page routing test for App Service Builder',
  url: 'https://example.com',
  baseUrl: process.env.DOCS_BASE_URL || '/',
  trailingSlash,
  onBrokenLinks: 'throw',

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: { sidebarPath: './sidebars.js' },
        blog: false,
      }),
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'Hello Docusaurus',
      items: [{ type: 'docSidebar', sidebarId: 'docs', label: 'Docs', position: 'left' }],
    },
  },
};

module.exports = config;
