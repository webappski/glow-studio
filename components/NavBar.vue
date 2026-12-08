<template>
  <header ref="headerEl" :class="['nav', { 'nav--scrolled': scrolled }]">
    <p class="demo-notice">
      {{ m.demo.notice }} {{ m.demo.controller }}
      <a :href="m.demo.privacyHref" target="_blank" rel="noopener">{{ m.demo.privacy }}</a>
    </p>
    <div class="container nav-inner">
      <a href="#" class="nav-logo">Glow Studio</a>

      <nav class="nav-links" :class="{ 'nav-links--open': menuOpen }">
        <a href="#services" @click="menuOpen = false">{{ m.nav.services }}</a>
        <a href="#gallery" @click="menuOpen = false">{{ m.nav.gallery }}</a>
        <a href="#team" @click="menuOpen = false">{{ m.nav.team }}</a>
        <a href="#reviews" @click="menuOpen = false">{{ m.nav.reviews }}</a>
        <a href="#booking" class="nav-cta" @click="menuOpen = false">{{ m.nav.book }}</a>
      </nav>

      <div class="nav-lang" role="group" :aria-label="m.nav.language">
        <button
          v-for="code in LOCALES"
          :key="code"
          type="button"
          :class="['lang-btn', { 'lang-btn--active': code === locale }]"
          :aria-pressed="code === locale"
          :aria-label="LOCALE_NAMES[code]"
          :lang="code"
          @click="setLocale(code)"
        >
          {{ code.toUpperCase() }}
        </button>
      </div>

      <button
        class="nav-burger"
        :class="{ 'nav-burger--open': menuOpen }"
        @click="menuOpen = !menuOpen"
        :aria-label="m.nav.menu"
      >
        <span /><span /><span />
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const { locale, m, setLocale } = useLocale();
const scrolled = ref(false);
const menuOpen = ref(false);
const headerEl = ref<HTMLElement | null>(null);
let headerObserver: ResizeObserver | null = null;

function publishHeaderHeight() {
  if (headerEl.value) {
    document.documentElement.style.setProperty('--nav-h', `${headerEl.value.offsetHeight}px`);
  }
}

function handleScroll() {
  scrolled.value = window.scrollY > 80;
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
  publishHeaderHeight();
  if (headerEl.value && 'ResizeObserver' in window) {
    headerObserver = new ResizeObserver(publishHeaderHeight);
    headerObserver.observe(headerEl.value);
  }
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  headerObserver?.disconnect();
});
</script>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: all 0.4s var(--ease);
}

/* Fictional-business notice: first in the fixed header, so it is always on top and never under the nav.
   No z-index: the open mobile menu (z-index 5) covers it instead of the other way round. */
.demo-notice {
  padding: 6px 16px;
  background: var(--charcoal);
  color: var(--cream);
  font-size: 0.72rem;
  line-height: 1.4;
  text-align: center;
  overflow-wrap: anywhere;
}

/* main.css strips link underlines; without it the privacy link reads as plain text */
.demo-notice a {
  text-decoration: underline;
}

.nav--scrolled {
  background: rgba(250, 247, 242, 0.92);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 1px 0 rgba(44, 44, 44, 0.06);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 20px;
  transition: padding 0.4s var(--ease);
}

.nav--scrolled .nav-inner {
  padding-block: 12px;
}

.nav-logo {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-weight: 600;
  font-style: italic;
  font-size: 1.6rem;
  color: var(--white);
  transition: color var(--transition);
  z-index: 10;
}

.nav--scrolled .nav-logo {
  color: var(--charcoal);
}

.nav-links {
  display: none;
  align-items: center;
  gap: 36px;
}

.nav-links a {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.88rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.8);
  letter-spacing: 0.5px;
  transition: color var(--transition);
  position: relative;
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1.5px;
  background: var(--rose);
  transition: width var(--transition);
}

.nav-links a:hover::after {
  width: 100%;
}

.nav--scrolled .nav-links a {
  color: var(--text-light);
}

.nav--scrolled .nav-links a:hover {
  color: var(--charcoal);
}

.nav-links .nav-cta {
  padding: 10px 28px;
  background: var(--rose);
  color: var(--white) !important;
  border-radius: 100px;
  font-weight: 700;
  letter-spacing: 0.5px;
  transition: background var(--transition), transform var(--transition);
}

.nav-links .nav-cta::after {
  display: none;
}

.nav-links .nav-cta:hover {
  background: var(--rose-hover);
  transform: translateY(-1px);
}

/* Language switcher — always visible, next to the burger on mobile */
.nav-lang {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-left: auto;
  margin-right: 14px;
  position: relative;
  z-index: 10;
}

.lang-btn {
  padding: 4px 6px;
  background: none;
  border: 1px solid transparent;
  border-radius: 100px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  transition: color var(--transition), border-color var(--transition);
}

.lang-btn:hover,
.lang-btn--active {
  color: var(--white);
}

.lang-btn--active {
  border-color: rgba(255, 255, 255, 0.5);
}

.nav--scrolled .lang-btn {
  color: var(--text-light);
}

.nav--scrolled .lang-btn:hover,
.nav--scrolled .lang-btn--active {
  color: var(--charcoal);
}

.nav--scrolled .lang-btn--active {
  border-color: var(--rose);
}

/* Burger */
.nav-burger {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 28px;
  height: 28px;
  background: none;
  border: none;
  cursor: pointer;
  z-index: 10;
  padding: 0;
}

.nav-burger span {
  display: block;
  width: 100%;
  height: 2px;
  background: var(--white);
  border-radius: 2px;
  transition: all 0.3s var(--ease);
}

.nav--scrolled .nav-burger span {
  background: var(--charcoal);
}

.nav-burger--open span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.nav-burger--open span:nth-child(2) {
  opacity: 0;
  transform: scaleX(0);
}

.nav-burger--open span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* Mobile menu */
.nav-links--open {
  display: flex;
  flex-direction: column;
  position: fixed;
  inset: 0;
  background: var(--dark-warm);
  justify-content: center;
  align-items: center;
  gap: 32px;
  z-index: 5;
}

.nav-links--open a {
  font-size: 1.4rem;
  color: rgba(255, 255, 255, 0.85) !important;
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-weight: 500;
  letter-spacing: 1px;
}

.nav-links--open .nav-cta {
  font-size: 1rem !important;
  font-family: 'DM Sans', sans-serif !important;
  margin-top: 12px;
}

/* 1024, not 768: with the language switcher, de/ru/pl links no longer fit on one line below ~900px */
@media (min-width: 1024px) {
  .nav-links {
    display: flex;
    margin-left: auto;
  }

  .nav-lang {
    margin-left: 28px;
    margin-right: 0;
  }

  .nav-burger {
    display: none;
  }
}
</style>
