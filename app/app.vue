<script lang="ts" setup>
const { t } = useI18n();

useSeoMeta({
    description: () => t("site_description"),
    ogTitle: () => `Rozet - ${t("site_title")}`,
    ogDescription: () => t("site_description"),
    twitterTitle: () => `Rozet - ${t("site_title")}`,
    twitterDescription: () => t("site_description"),
    twitterCard: "summary_large_image",
});

// <html lang>, canonical and hreflang links for the Turkish and English pages
const i18nHead = useLocaleHead({ dir: true, lang: true, seo: true });
useHead(() => ({
    title: t("site_title"),
    htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang },
    link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "icon", type: "image/png", href: "/favicon.png" },
        ...(i18nHead.value.link ?? []),
    ],
    meta: [ ...(i18nHead.value.meta ?? []) ],
}));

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

