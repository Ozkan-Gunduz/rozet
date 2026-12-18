<script lang="ts" setup>
const desc = "Rozet - Projelerin için README rozetleri oluştur. Türkçe karakter desteği, görsel oluşturucu ve ücretsiz API ile SVG rozetler.";
useSeoMeta({
    description: desc,
    ogTitle: "Rozet - README rozetleri, Türkçe",
    ogDescription: desc,
    ogUrl: "https://rozet.dev",
    twitterTitle: "Rozet - README rozetleri, Türkçe",
    twitterDescription: desc,
    twitterCard: "summary_large_image",
});
useHead({
    htmlAttrs: { lang: "tr" },
    link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
});

const show = ref(false);
</script>

<template>
    <div>
        <NuxtRouteAnnouncer />
        <NuxtPage />

        <Skew :show />
    </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #333;
}
</style>

