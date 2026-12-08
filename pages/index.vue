<template>
  <main>
    <NavBar />
    <HeroSection />
    <ServicesMenu />
    <GallerySection />
    <TeamSection />
    <TestimonialsSection />
    <BookingForm />
    <FooterSection />
  </main>
</template>

<script setup lang="ts">
const { locale, m } = useLocale();

useHead({
  htmlAttrs: { lang: locale },
  title: computed(() => m.value.meta.title),
  meta: [{ name: 'description', content: computed(() => m.value.meta.description) }],
});

// After hydration, so the server HTML and the first client render match. Not onMounted:
// a prerendered (generate) page hydrates on "/" and Nuxt puts ?lang back only after that.
onNuxtReady(() => {
  locale.value = detectClientLocale();
});
</script>
