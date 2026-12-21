import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import './styles/tokens.css'
import './styles/global.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/motion.css'
import './styles/responsive.css'

import Layout from './Layout.vue'
import CrystalHero from './components/CrystalHero.vue'
import JellyButton from './components/JellyButton.vue'
import GlassCard from './components/GlassCard.vue'
import BrandCard from './components/BrandCard.vue'
import RankingPanel from './components/RankingPanel.vue'
import PricingPanel from './components/PricingPanel.vue'
import AIToolCard from './components/AIToolCard.vue'
import ClientCard from './components/ClientCard.vue'
import ArticleCard from './components/ArticleCard.vue'
import FloatingTOC from './components/FloatingTOC.vue'
import EdgeNovaAside from './components/EdgeNovaAside.vue'
import Ranking2027Full from './components/Ranking2027Full.vue'
import SearchPanel from './components/SearchPanel.vue'
import PagefindSearch from './components/PagefindSearch.vue'
import HomePortal from './components/HomePortal.vue'
import AiToolsDirectory from './components/AiToolsDirectory.vue'
import ClientsDirectory from './components/ClientsDirectory.vue'
import FaqExplorer from './components/FaqExplorer.vue'
import BrandProfileView from './components/BrandProfileView.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('CrystalHero', CrystalHero)
    app.component('JellyButton', JellyButton)
    app.component('GlassCard', GlassCard)
    app.component('BrandCard', BrandCard)
    app.component('RankingPanel', RankingPanel)
    app.component('PricingPanel', PricingPanel)
    app.component('AIToolCard', AIToolCard)
    app.component('ClientCard', ClientCard)
    app.component('ArticleCard', ArticleCard)
    app.component('FloatingTOC', FloatingTOC)
    app.component('EdgeNovaAside', EdgeNovaAside)
    app.component('Ranking2027Full', Ranking2027Full)
    app.component('SearchPanel', SearchPanel)
    app.component('PagefindSearch', PagefindSearch)
    app.component('HomePortal', HomePortal)
    app.component('AiToolsDirectory', AiToolsDirectory)
    app.component('ClientsDirectory', ClientsDirectory)
    app.component('FaqExplorer', FaqExplorer)
    app.component('BrandProfileView', BrandProfileView)
  },
} satisfies Theme
