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
  { text: 'First steps', link: '/getting-started' },
  { text: 'Design packs', link: '/design-packs' }
]

const usingTheEditor = [
  { text: 'The editor', link: '/editor' },
  { text: 'Drafts and publishing', link: '/publishing' },
  { text: 'Sections, rows and columns', link: '/layout' },
  { text: 'Design options', link: '/design-options' },
  { text: 'Visibility', link: '/visibility' },
  { text: 'Translations', link: '/translations' },
  { text: 'Saved blocks', link: '/saved-blocks' },
  { text: 'Version history', link: '/history' }
]

// The blocks by family, as on the All blocks page. Each family folds in the sidebar.
const b = (text: string, slug: string) => ({ text, link: `/blocks/${slug}` })
const blockFamilies = [
  { text: 'Basic', collapsed: true, items: [b('Hero', 'hero'), b('Text', 'text'), b('Image', 'image'), b('Button', 'button'), b('Cards', 'cards'), b('Video', 'video'), b('Frequently asked questions', 'faq'), b('Testimonials', 'testimonials'), b('Stats', 'stats'), b('Divider', 'divider'), b('Columns (legacy)', 'columns')] },
  { text: 'Header and footer', collapsed: true, items: [b('Links', 'links'), b('Contact details', 'contact'), b('Legal links', 'legal'), b('Copyright', 'copyright'), b('Logo', 'logo'), b('Language selector', 'langselector'), b('Menu', 'menu')] },
  { text: 'Marketing', collapsed: true, items: [b('Pricing table', 'pricing'), b('Steps', 'steps'), b('Logos and partners', 'logos'), b('Team', 'team'), b('Gallery', 'gallery'), b('Slider', 'slider'), b('Tabs', 'tabs'), b('Countdown', 'countdown'), b('Notice banner', 'notice')] },
  { text: 'Content', collapsed: true, items: [b('News', 'news'), b('Events', 'events'), b('Blog', 'blog'), b('Map', 'map'), b('Social links', 'social'), b('Table', 'table'), b('Quote', 'quote'), b('Icon list', 'iconlist')] },
  { text: 'Moodle data', collapsed: true, items: [b('Courses', 'courses'), b('Course header', 'courseheader'), b('Course details', 'coursedetails'), b('Course progress', 'courseprogress'), b('Course cards', 'coursecards'), b('Category header', 'categoryheader'), b('Course categories', 'coursecategories'), b('My courses', 'mycourses'), b('Progress', 'progress'), b('Upcoming deadlines', 'deadlines'), b('Recently accessed', 'recentcourses'), b('Badges', 'badges'), b('Calendar', 'calendar'), b('Course catalogue', 'catalogue'), b('Course search', 'coursesearch')] },
  { text: 'Personal area', collapsed: true, items: [b('Course analytics', 'courseanalytics'), b('Quiz attempts', 'quizattempts'), b('Participants', 'participants'), b('Recent forum posts', 'forumposts'), b('To do', 'todo'), b('Grades', 'grades')] },
  { text: 'Forms', collapsed: true, items: [b('Contact form', 'contactform')] }
]

const blocks = [
  { text: 'All blocks', link: '/blocks/' },
  { text: 'Variants and headings', link: '/blocks/variants' },
  { text: 'Icons', link: '/blocks/icons' },
  ...blockFamilies
]

const zonesAndPages = [
  { text: 'Zones', link: '/zones' },
  { text: 'Static pages', link: '/static-pages' }
]

const design = [
  { text: 'Global styles and dark mode', link: '/global-styles' },
  { text: 'Navigation bar', link: '/navbar' },
  { text: 'Menus', link: '/menus' },
  { text: 'Moodle pages', link: '/moodle-pages' },
  { text: 'Import and export', link: '/import-export' }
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
        activeMatch: '^/(overview|installation|getting-started|design-packs|updating|uninstalling|privacy)',
        items: [
          { text: 'Getting started', items: gettingStarted },
          { text: 'Administration', items: administration }
        ]
      },
      {
        text: 'Editor',
        activeMatch: '^/(editor|publishing|layout|design-options|visibility|translations|saved-blocks|history|global-styles|navbar|menus|moodle-pages|import-export)',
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
