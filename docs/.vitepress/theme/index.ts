// Extends the default theme with the mooBuilder tokens, the Inter font and the logo, and shows the site
// footer on documentation pages. VitePress hides its footer wherever the sidebar is visible, which is every
// page except the home page; the trademark notice must appear on every public page.
import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import DocFooterNotice from './DocFooterNotice.vue'
import Logo from './Logo.vue'
import './fonts.css'
import './tokens.css'
import './tokens-dark.css'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-title-before': () => h(Logo),
      'doc-after': () => h(DocFooterNotice)
    })
} satisfies Theme
