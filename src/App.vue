<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowRight, Building2, ExternalLink, Github, GraduationCap, Languages, Mail, MapPin, Menu, User, X } from 'lucide-vue-next'
import { content, profile, publications } from './content'

const language = ref('en')
const menuOpen = ref(false)
const t = computed(() => content[language.value])
const sections = ['about', 'research', 'publications', 'contact']
let revealObserver
let frameId

function updateScrollProgress() {
  if (frameId) return
  frameId = requestAnimationFrame(() => {
    const root = document.documentElement
    const maxScroll = root.scrollHeight - window.innerHeight
    root.style.setProperty('--scroll-progress', maxScroll > 0 ? window.scrollY / maxScroll : 0)
    frameId = undefined
  })
}

onMounted(() => {
  updateScrollProgress()
  window.addEventListener('scroll', updateScrollProgress, { passive: true })
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12 })
  document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element))
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollProgress)
  if (frameId) cancelAnimationFrame(frameId)
  revealObserver?.disconnect()
})

function toggleLanguage() {
  language.value = language.value === 'en' ? 'zh' : 'en'
  document.documentElement.lang = language.value === 'en' ? 'en' : 'zh-CN'
}
</script>

<template>
  <header class="site-header"><nav class="nav-wrap" aria-label="Primary navigation">
    <a class="wordmark" href="#about">{{ language === 'en' ? 'JJ' : '蒋' }}</a>
    <div class="nav-links" :class="{ open: menuOpen }"><a v-for="(section, index) in sections" :key="section" :href="`#${section}`" @click="menuOpen = false">{{ t.nav[index] }}</a></div>
    <div class="nav-actions"><button type="button" class="language-button" :aria-label="language === 'en' ? '切换为中文' : 'Switch to English'" @click="toggleLanguage"><Languages :size="16" /><span>{{ language === 'en' ? '中' : 'EN' }}</span></button><button type="button" class="menu-button" :aria-label="menuOpen ? t.close : t.menu" @click="menuOpen = !menuOpen"><X v-if="menuOpen" :size="20" /><Menu v-else :size="20" /></button></div>
  </nav></header>

  <main>
    <section id="about" class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="role">{{ t.role }}</p>
          <h1>{{ t.name }}</h1>
          <h2>{{ t.intro }}</h2>
          <p class="bio">{{ t.bio }}</p>
          <div class="primary-links">
            <a :href="profile.scholar" target="_blank" rel="noreferrer"><GraduationCap :size="17" />{{ t.scholar }}<ExternalLink :size="13" /></a>
            <a :href="profile.lab_url" target="_blank" rel="noreferrer"><Building2 :size="17" />{{ t.lab }}<ExternalLink :size="13" /></a>
            <a :href="profile.github" target="_blank" rel="noreferrer"><Github :size="17" />{{ t.github }}<ExternalLink :size="13" /></a>
          </div>
        </div>
        <aside class="profile-panel">
          <div class="profile-avatar"><img :src="profile.avatar" :alt="t.name" /></div>
          <p class="profile-name">{{ t.name }}</p>
          <p class="profile-role">{{ profile.degree }}</p>
          <ul class="profile-meta">
            <li><User :size="15" /><span>{{ profile.supervisor }}</span></li>
            <li><Building2 :size="15" /><span>{{ profile.department }}<br />{{ profile.institution }}</span></li>
            <li><MapPin :size="15" /><span>{{ profile.location }}</span></li>
            <li><Mail :size="15" /><span>{{ profile.email }}</span></li>
          </ul>
          <div class="profile-education">
            <p>{{ language === 'en' ? 'Education' : '教育背景' }}</p>
            <ol>
              <li v-for="entry in profile.education" :key="entry.degree">
                <strong>{{ entry.degree }}</strong>
                <span>{{ entry.detail }}</span>
              </li>
            </ol>
          </div>
          <div class="profile-service">
            <p>{{ t.serviceTitle }}</p>
            <div class="service-tags"><a v-for="item in t.reviewerItems" :key="item.name" :href="item.url" target="_blank" rel="noreferrer">{{ item.short }}</a></div>
          </div>
        </aside>
      </div>
    </section>

    <section id="research" class="research-section reveal">
      <div class="container research-layout">
        <div class="research-intro">
          <p class="eyebrow">{{ t.researchEyebrow }}</p>
          <h2>{{ t.researchTitle }}</h2>
          <p>{{ t.researchLead }}</p>
        </div>
        <div class="research-lines">
          <article v-for="area in t.researchAreas" :key="area.title">
            <h3>{{ area.title }}</h3>
            <p>{{ area.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="architecture-section reveal">
      <div class="container">
        <div class="architecture-heading">
          <div>
            <p class="eyebrow">{{ t.architectureEyebrow }}</p>
            <h2>{{ t.architectureTitle }}</h2>
          </div>
          <p>{{ t.architectureCaption }}</p>
        </div>
        <a class="architecture-figure" href="https://arxiv.org/abs/2507.13637" target="_blank" rel="noreferrer">
          <img src="/images/cfm-framework.png" :alt="t.architectureAlt" />
          <span>CFM Survey · {{ t.viewPaper }}<ExternalLink :size="12" /></span>
        </a>
      </div>
    </section>

    <section id="publications" class="publications-section reveal">
      <div class="container">
        <div class="section-heading">
          <div>
            <p class="eyebrow">{{ t.publicationsEyebrow }}</p>
            <h2>{{ t.publicationsTitle }}</h2>
          </div>
          <a class="scholar-link" :href="profile.scholar" target="_blank" rel="noreferrer">{{ t.viewOnScholar }}<ArrowRight :size="16" /></a>
        </div>
        <div class="publication-list">
          <article v-for="publication in publications" :key="publication.title" class="publication-item">
            <div class="publication-main">
              <h3>{{ publication.title }}</h3>
              <p>{{ publication.authors }}</p>
              <p class="venue">{{ publication.venue }}</p>
            </div>
            <div class="publication-meta">
              <span class="publication-year">{{ publication.year }}</span>
              <div class="paper-links">
                <a :href="publication.paper" target="_blank" rel="noreferrer">{{ t.paper }}<ExternalLink :size="12" /></a>
                <a v-if="publication.resource" :href="publication.resource.url" target="_blank" rel="noreferrer"><Github :size="13" />{{ publication.resource.label || t.code }}</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="contact" class="contact-section reveal">
      <div class="container contact-grid">
        <div>
          <p class="eyebrow">{{ t.contactEyebrow }}</p>
          <h2>{{ t.contactTitle }}</h2>
          <p class="contact-lead">{{ t.contactLead }}</p>
        </div>
        <div class="contact-actions">
          <a class="email-link" :href="`mailto:${profile.email}`">
            <Mail :size="20" />
            <span>
              <small>{{ t.email }}</small>
              <strong>{{ profile.email }}</strong>
            </span>
          </a>
          <div class="primary-links">
            <a :href="profile.lab_url" target="_blank" rel="noreferrer"><Building2 :size="17" />{{ t.lab }}<ExternalLink :size="13" /></a>
            <a :href="profile.scholar" target="_blank" rel="noreferrer"><GraduationCap :size="17" />{{ t.scholar }}<ExternalLink :size="13" /></a>
            <a :href="profile.github" target="_blank" rel="noreferrer"><Github :size="17" />{{ t.github }}<ExternalLink :size="13" /></a>
          </div>
        </div>
      </div>
    </section>
  </main>
  <footer><div class="container"><p>{{ t.footer }}</p><p>© 2026</p></div></footer>
</template>
