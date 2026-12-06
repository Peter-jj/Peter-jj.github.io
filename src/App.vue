<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { BookOpen, GraduationCap, Languages, Mail, Menu, X } from 'lucide-vue-next'
import { copy, papers, profile, reviewVenues } from './content'
import portrait from './assets/jun-jiang.webp'

const page = document.documentElement.dataset.page
const home = document.documentElement.dataset.home || './index.html'
const languageQuery = new URLSearchParams(window.location.search).get('lang')
const pages = { profile: home, publications: './publications.html', service: './service.html' }
const filters = ['all', 'journals', 'conferences', 'preprints']
const language = ref(languageQuery === 'zh' ? 'zh' : 'en')
const t = computed(() => copy[language.value])
const menuOpen = ref(false)
function pageHref(id) {
  return pages[id] + (language.value === 'zh' ? '?lang=zh' : '')
}
const filter = ref('all')
const visiblePapers = computed(() => filter.value === 'all' ? papers : papers.filter(p => p.group === filter.value))
const menuButton = ref(null)
watch(language, value => {
  document.documentElement.lang = value === 'en' ? 'en' : 'zh-CN'
  document.title = t.value.nav[page] + ' · ' + t.value.name
}, { immediate: true })

function closeMenu(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
    menuButton.value?.focus()
  }
}
onMounted(() => {
  window.addEventListener('keydown', closeMenu)
  if (page === 'publications' && window.location.hash) {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }
})
onUnmounted(() => {
  window.removeEventListener('keydown', closeMenu)
})
</script>
<template>
  <a class="skip" href="#main">{{ t.skip }}</a>
  <header>
    <div class="wrap mast">
      <a class="brand" :href="pageHref('profile')" @click="menuOpen = false"><span class="brand-icon" aria-hidden="true"><i v-for="n in 7" :key="n"></i></span>Jun Jiang</a>
      <nav id="primary-nav" :class="{open: menuOpen}" :aria-label="language === 'en' ? 'Main navigation' : '主导航'">
        <a v-for="(label, id) in t.nav" :key="id" :href="pageHref(id)" :aria-current="id === page ? 'page' : undefined" @click="menuOpen = false">{{ label }}</a>
      </nav>
      <div class="mast-actions">
        <button class="language" type="button" :lang="language === 'en' ? 'zh-CN' : 'en'" @click="language = language === 'en' ? 'zh' : 'en'"><Languages :size="16" />{{ language === 'en' ? '中文' : 'English' }}</button>
        <button ref="menuButton" class="mobile-menu" :aria-expanded="menuOpen" aria-controls="primary-nav" :aria-label="menuOpen ? t.close : t.menu" @click="menuOpen = !menuOpen"><component :is="menuOpen ? X : Menu" :size="21"/></button>
      </div>
    </div>
  </header>
  <main id="main" tabindex="-1">
    <template v-if="page === 'profile'">
      <section id="about" class="profile-band" tabindex="-1">
        <div class="wrap hero">
          <img class="portrait" :src="portrait" :alt="t.name" width="150" height="164">
          <div class="hero-copy">
            <h1>{{ t.name }} <small :lang="language === 'en' ? 'zh-CN' : 'en'">{{ t.otherName }}</small></h1>
            <div class="bio">
              <p>{{ t.advisorLead }}<a :href="profile.advisor" target="_blank" rel="noreferrer">{{ t.advisorName }}</a>{{ t.period }}</p>
              <p>{{ t.interests }}</p>
            </div>
            <div class="actions">
              <a class="btn primary" :href="pageHref('publications')"><BookOpen :size="17"/>{{ t.papers }}</a>
              <a class="btn" :href="'mailto:' + profile.email"><Mail :size="17"/>{{ t.contact }}</a>
              <a class="btn" :href="profile.scholar" target="_blank" rel="noreferrer"><GraduationCap :size="18"/>Google Scholar</a>
            </div>
          </div>
        </div>
      </section>
      <section class="themes" aria-labelledby="themes-heading">
        <div class="wrap">
          <h2 id="themes-heading">{{ t.themesHeading }}</h2>
          <div class="theme-list">
            <article v-for="theme in t.themes" :key="theme.title">
              <h3>{{ theme.title }}</h3>
              <p>{{ theme.text }}</p>
              <ul v-if="theme.reading?.length" class="theme-papers">
                <li v-for="[id, label, url] in theme.reading" :key="id">
                  <a :href="url || pageHref('publications') + '#' + id" :target="url ? '_blank' : undefined" :rel="url ? 'noreferrer' : undefined">{{ label }}</a>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </template>
    <section v-else-if="page === 'publications'" id="publications" class="papers block"><div class="wrap">
      <h1>{{ t.papers }}</h1>
      <div role="group" :aria-label="t.filters" class="filters"><button v-for="key in filters" :key="key" type="button" :aria-pressed="key === filter" @click="filter = key">{{ t[key] }}</button></div>
      <div class="papers-list"><article v-for="p in visiblePapers" :id="p.id" :key="p.id" tabindex="-1">
        <div><div class="venue">{{ p.venue }}</div>
          <h2 lang="en">{{ p.title }}</h2>
          <p class="authors" v-if="p.authors"><template v-for="(part, i) in p.authors.split(/(J\. Jiang)/)" :key="i"><strong v-if="part === 'J. Jiang'">Jun Jiang</strong><template v-else>{{ part }}</template></template></p>
          <p class="authors" v-else>Jun Jiang · {{ p.note[language === 'en' ? 0 : 1] }}</p>
          <p v-if="p.id==='bench' || p.id==='codec'" class="paper-note">{{ p.id==='bench' ? (language==='en' ? 'Project lead for the six-domain, six-task-group benchmark.' : '主导构建覆盖六类数据域、六组任务的统一评测基准。') : (language==='en' ? 'A variable-rate neural codec that balances channel reconstruction accuracy and feedback overhead.' : '通过可变码率编码，在信道重建精度与反馈开销之间取得平衡。') }}</p>
        </div>
        <div v-if="p.links.length || p.citation" class="paper-links">
          <a v-for="[label, url] in p.links" :key="url" :href="url" target="_blank" rel="noreferrer">{{ t[label] }}</a>
          <a v-if="p.citation" class="citation-count" :href="p.citation.source" target="_blank" rel="noreferrer"
             :title="language === 'en' ? 'OpenAlex citation count, checked 5 Dec 2026' : 'OpenAlex 被引次数，核对于 2026 年 12 月 5 日'">
            {{ language === 'en' ? 'Cited by ' + p.citation.count : '被引 ' + p.citation.count + ' 次' }}
          </a>
        </div>
      </article></div>
    </div></section>
    <section v-else-if="page === 'service'" class="service block" aria-labelledby="service-title">
      <div class="wrap">
        <h1 id="service-title">{{ t.serviceHeading }}</h1>
        <section v-for="(venues, group) in reviewVenues" :key="group" class="review-group">
          <h2>{{ t[group] }}</h2>
          <ul class="review-venues" lang="en">
            <li v-for="[short, name] in venues" :key="short">
              <strong>{{ short }}</strong>
              <span>{{ name }}</span>
            </li>
          </ul>
        </section>
      </div>
    </section>
  </main>
  <footer id="contact"><div class="wrap"><div><p class="footer-name">Jun Jiang <small>蒋骏</small></p><a :href="'mailto:'+profile.email">{{ profile.email }}</a></div>
    <div><strong>{{ t.links }}</strong><div class="foot-links"><a :href="profile.scholar">Google Scholar</a><a :href="profile.lab">{{ t.lab }}</a><a :href="profile.github">GREAT Wireless AI</a></div></div>
    <a v-if="page === 'publications'" href="#main">{{ t.top }}</a></div></footer>
</template>
