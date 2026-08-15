<script setup>
import { computed, ref } from 'vue'
import { ArrowRight, Building2, ExternalLink, Github, GraduationCap, Languages, Mail, Menu, X } from 'lucide-vue-next'
import { content, profile, publications } from './content'

const language = ref('en')
const menuOpen = ref(false)
const t = computed(() => content[language.value])
const sections = ['about', 'research', 'publications', 'service', 'contact']
function toggleLanguage() { language.value = language.value === 'en' ? 'zh' : 'en'; document.documentElement.lang = language.value === 'en' ? 'en' : 'zh-CN' }
</script>

<template>
  <header class="site-header"><nav class="nav-wrap" aria-label="Primary navigation">
    <a class="wordmark" href="#about">{{ profile.initials }}<span></span></a>
    <div class="nav-links" :class="{ open: menuOpen }"><a v-for="(section, index) in sections" :key="section" :href="`#${section}`" @click="menuOpen = false">{{ t.nav[index] }}</a></div>
    <div class="nav-actions"><button type="button" class="language-button" :aria-label="language === 'en' ? '切换为中文' : 'Switch to English'" @click="toggleLanguage"><Languages :size="16" /><span>{{ language === 'en' ? '中' : 'EN' }}</span></button><button type="button" class="menu-button" :aria-label="menuOpen ? t.close : t.menu" @click="menuOpen = !menuOpen"><X v-if="menuOpen" :size="20" /><Menu v-else :size="20" /></button></div>
  </nav></header>

  <main>
    <section id="about" class="hero"><div class="container hero-grid"><div class="hero-copy"><p class="role">{{ t.role }}</p><h1>{{ profile.name }}</h1><p class="affiliation">{{ t.affiliation }}</p><h2>{{ t.intro }}</h2><p class="bio">{{ t.bio }}</p><div class="primary-links"><a :href="profile.scholar"><GraduationCap :size="17" />{{ t.scholar }}<ExternalLink :size="13" /></a><a :href="profile.github"><Github :size="17" />{{ t.github }}<ExternalLink :size="13" /></a></div></div><aside class="profile-panel"><div class="profile-avatar"><img :src="profile.avatar" :alt="profile.name" /></div><p>{{ t.profileTitle }}</p><ul><li v-for="item in t.profileItems" :key="item">{{ item }}</li></ul><div class="institution"><Building2 :size="16" /><span>{{ t.affiliation }}</span></div></aside></div></section>

    <section id="research" class="research-section"><div class="container research-layout"><div class="research-intro"><p class="eyebrow">{{ t.researchEyebrow }}</p><h2>{{ t.researchTitle }}</h2><p>{{ t.researchLead }}</p></div><div class="research-lines"><article v-for="(area, index) in t.researchAreas" :key="area.title"><span>{{ String(index + 1).padStart(2, '0') }}</span><div><h3>{{ area.title }}</h3><p>{{ area.text }}</p></div></article></div></div></section>

    <section class="architecture-section"><div class="container"><div class="architecture-heading"><div><p class="eyebrow">{{ t.architectureEyebrow }}</p><h2>{{ t.architectureTitle }}</h2></div><p>{{ t.architectureCaption }}</p></div><div class="architecture-flow"><div class="flow-node"><span class="node-number">01</span><strong>{{ t.architectureNodes[0] }}</strong><small>CSI · CIR · Positioning data</small></div><ArrowRight class="flow-arrow" :size="20" aria-hidden="true" /><div class="flow-node featured"><span class="node-number">02</span><strong>{{ t.architectureNodes[1] }}</strong><small>Pre-training · Transfer · Adaptation</small></div><ArrowRight class="flow-arrow" :size="20" aria-hidden="true" /><div class="flow-node"><span class="node-number">03</span><strong>{{ t.architectureNodes[2] }}</strong><small v-for="task in t.tasks" :key="task">{{ task }}</small></div></div></div></section>

    <section id="publications" class="publications-section"><div class="container"><div class="section-heading"><div><p class="eyebrow">{{ t.publicationsEyebrow }}</p><h2>{{ t.publicationsTitle }}</h2></div><a class="scholar-link" :href="profile.scholar">{{ t.viewOnScholar }}<ArrowRight :size="16" /></a></div><div class="publication-list"><article v-for="(publication, index) in publications" :key="publication.title" class="publication-item"><span class="publication-index">{{ String(index + 1).padStart(2, '0') }}</span><div><h3>{{ publication.title }}</h3><p>{{ publication.authors }}</p><p class="venue">{{ publication.venue }}</p></div><div class="publication-meta"><span>{{ publication.year }}</span><div class="paper-links"><a :href="publication.paper" target="_blank" rel="noreferrer">{{ t.paper }}<ExternalLink :size="12" /></a><a :href="publication.code" target="_blank" rel="noreferrer"><Github :size="13" />{{ t.code }}</a></div></div></article></div></div></section>

    <section id="service" class="service-section"><div class="container service-grid"><div><p class="eyebrow">{{ t.serviceEyebrow }}</p><h2>{{ t.serviceTitle }}</h2></div><div><p class="service-lead">{{ t.serviceLead }}</p><ul class="reviewer-list"><li v-for="(item, index) in t.reviewerItems" :key="item.name"><span>0{{ index + 1 }}</span><a :href="item.url" target="_blank" rel="noreferrer">{{ item.name }}<ExternalLink :size="12" /></a></li></ul></div></div></section>
    <section id="contact" class="contact-section"><div class="container contact-grid"><div><p class="eyebrow">{{ t.contactEyebrow }}</p><h2>{{ t.contactTitle }}</h2></div><div><a class="email-link" :href="`mailto:${profile.email}`"><Mail :size="18" /><span><small>{{ t.email }}</small>{{ profile.email }}</span></a><div class="primary-links"><a :href="profile.lab"><Building2 :size="17" />{{ t.lab }}<ExternalLink :size="13" /></a><a :href="profile.github"><Github :size="17" />{{ t.github }}<ExternalLink :size="13" /></a></div></div></div></section>
  </main>
  <footer><div class="container"><p>{{ t.footer }}</p><p>© 2026</p></div></footer>
</template>
