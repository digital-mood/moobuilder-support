import { defineConfig } from 'vitepress'

const repo = 'https://github.com/digital-mood/moobuilder-support'

// Site base path. Kept in a constant so head assets resolve under it too.
const base = '/'

// Public address of the site, for the canonical link, the Open Graph tags and sitemap.xml.
const siteUrl = 'https://support.moobuilder.io'
const siteName = 'mooBuilder'
const siteDescription = 'Public documentation and support portal for mooBuilder, by digitalMood.'

// The product site, where the plans are.
const productUrl = 'https://moobuilder.io'

// Address of a page from its source file, following cleanUrls (index.md is the folder, the extension goes).
function pageUrl(relativePath: string): string {
  const path = relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return `${siteUrl}/${path}`
}

const gettingStarted = [
  { text: 'Overview', link: '/overview' },
  { text: 'Requirements and installation', link: '/installation' },
  { text: 'First steps', link: '/getting-started' }
]

const usingTheEditor = [
  { text: 'The editor', link: '/editor' },
  { text: 'Sections, rows and columns', link: '/layout' },
  { text: 'Design options', link: '/design-options' },
  { text: 'Visibility', link: '/visibility' },
  { text: 'Translations', link: '/translations' },
  { text: 'Saved blocks', link: '/saved-blocks' },
  { text: 'Version history', link: '/history' }
]

const blocks = [
  { text: 'All blocks', link: '/blocks/' },
  { text: 'Hero', link: '/blocks/hero' },
  { text: 'Text', link: '/blocks/text' },
  { text: 'Image', link: '/blocks/image' },
  { text: 'Columns', link: '/blocks/columns' },
  { text: 'Courses', link: '/blocks/courses' },
  { text: 'Course header', link: '/blocks/courseheader' },
  { text: 'Button', link: '/blocks/button' },
  { text: 'Cards', link: '/blocks/cards' },
  { text: 'Video', link: '/blocks/video' },
  { text: 'Frequently asked questions', link: '/blocks/faq' },
  { text: 'Testimonials', link: '/blocks/testimonials' },
  { text: 'Stats', link: '/blocks/stats' },
  { text: 'Divider', link: '/blocks/divider' }
]

const zonesAndPages = [
  { text: 'Zones', link: '/zones' },
  { text: 'Static pages', link: '/static-pages' }
]

const design = [
  { text: 'Global styles and dark mode', link: '/global-styles' },
  { text: 'Import, export and design packs', link: '/import-export' }
]

const administration = [
  { text: 'Updating', link: '/updating' },
  { text: 'Uninstalling', link: '/uninstalling' },
  { text: 'Privacy', link: '/privacy' }
]

// The Help menu of the navigation bar keeps the four approved entries; the sidebar also lists Known limitations.
const help = [
  { text: 'Troubleshooting', link: '/troubleshooting' },
  { text: 'FAQ', link: '/faq' },
  { text: 'Support', link: '/support' },
  { text: 'Changelog', link: '/changelog' }
]

export default defineConfig({
  title: 'mooBuilder',
  description: siteDescription,
  lang: 'en-US',
  base,
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['meta', { name: 'theme-color', content: '#6439db' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'twitter:card', content: 'summary' }]
  ],

  sitemap: {
    hostname: siteUrl
  },

  // Canonical address and the Open Graph tags that change from page to page.
  transformHead({ pageData }) {
    const url = pageUrl(pageData.relativePath)
    const title = pageData.title && pageData.relativePath !== 'index.md' ? `${pageData.title} | ${siteName}` : siteName
    const description = pageData.description || siteDescription
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }]
    ]
  },

  themeConfig: {
    // The logo is drawn by the theme (Logo.vue), so that its colours follow the light and dark tokens.
    siteTitle: false,

    nav: [
      {
        text: 'Guide',
        activeMatch: '^/(overview|installation|getting-started|updating|uninstalling|privacy)',
        items: [
          { text: 'Getting started', items: gettingStarted },
          { text: 'Administration', items: administration }
        ]
      },
      {
        text: 'Editor',
        activeMatch: '^/(editor|layout|design-options|visibility|translations|saved-blocks|history|global-styles|import-export)',
        items: [
          { text: 'Using the editor', items: usingTheEditor },
          { text: 'Design', items: design }
        ]
      },
      { text: 'Blocks', link: '/blocks/', activeMatch: '^/blocks/' },
      { text: 'Zones and pages', activeMatch: '^/(zones|static-pages)', items: zonesAndPages },
      {
        text: 'Help',
        items: [
          { items: help },
          {
            items: [
              { text: 'Report a Bug', link: `${repo}/issues/new?template=bug_report.yml` },
              { text: 'Feature Request', link: `${repo}/issues/new?template=feature_request.yml` }
            ]
          },
          { items: [{ text: 'mooBuilder website', link: productUrl }] }
        ]
      },
      // In the bar only from 1280 px up (custom.css): below, they are in the Help menu.
      { text: 'Report a Bug', link: `${repo}/issues/new?template=bug_report.yml` },
      { text: 'Feature Request', link: `${repo}/issues/new?template=feature_request.yml` }
    ],

    sidebar: [
      { text: 'Getting started', items: gettingStarted },
      { text: 'Using the editor', items: usingTheEditor },
      { text: 'Blocks', collapsed: false, items: blocks },
      { text: 'Zones and pages', items: zonesAndPages },
      { text: 'Design', items: design },
      { text: 'Administration', items: administration },
      {
        text: 'Help',
        items: [help[0], { text: 'Known limitations', link: '/known-limitations' }, ...help.slice(1)]
      }
    ],

    socialLinks: [
      { icon: 'github', link: repo }
    ],

    editLink: {
      pattern: `${repo}/edit/main/docs/:path`,
      text: 'Suggest changes to this page'
    },

    search: {
      provider: 'local'
    },

    outline: {
      level: [2, 3]
    },

    footer: {
      // The two trademark lines are a permanent condition on every public surface:
      // keep them verbatim, with ® (never ™).
      message:
        `mooBuilder is a product by digitalMood. <a href="${productUrl}">moobuilder.io</a><br>` +
        'mooBuilder is an independent third-party plugin and is not affiliated with or endorsed by Moodle HQ.<br>' +
        'Moodle® is a registered trademark of Moodle Pty Ltd.',
      copyright: 'Copyright © digitalMood'
    }
  }
})
