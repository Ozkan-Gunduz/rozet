<template>
    <div class="privacy-page">
        <NavBar v-if="!isMobile" />
        <MobileNavBar v-if="isMobile" />

        <SubPageHeader
            title="Gizlilik"
            subtitle="Rozet hangi verileri işliyor, kısaca"
        />

        <main class="privacy-content">
            <section>
                <h2>Kısaca</h2>
                <p>
                    Rozet'te üyelik, giriş, ödeme ya da form yok. Senden ad, e-posta veya başka bir
                    kişisel bilgi istemiyoruz ve reklam ya da takip çerezi kullanmıyoruz.
                </p>
            </section>

            <section>
                <h2>Rozetler nasıl üretiliyor?</h2>
                <p>
                    Rozetin metni ve renkleri adresteki parametrelerden gelir (örneğin
                    <code>/api/badges/generate?primaryLabel=çay ile</code>). Bu parametreler bir
                    veritabanına kaydedilmez; SVG istek anında üretilir ve tarayıcılar ile CDN
                    tarafından önbelleğe alınır. Rozet metnine kişisel bilgi yazmamanı öneririz,
                    çünkü adres README'ler gibi herkese açık yerlerde görünür.
                </p>
            </section>

            <section>
                <h2>Barındırma ve sunucu kayıtları</h2>
                <p>
                    Site Cloudflare üzerinde çalışır. Her web sitesinde olduğu gibi, istekler
                    sırasında IP adresi, tarayıcı bilgisi ve istenen adres gibi teknik veriler
                    Cloudflare tarafından güvenlik ve işletim amacıyla işlenebilir. Bu veriler
                    Cloudflare'in kendi gizlilik politikasına tabidir.
                </p>
            </section>

            <section>
                <h2>Çerezler</h2>
                <p>
                    Reklam, analiz ya da takip çerezi kullanmıyoruz. Site, yeni bir sürüm
                    yayınlandığında sayfanın güncel kalması gibi yalnızca teknik amaçlarla
                    tarayıcı depolaması kullanabilir.
                </p>
            </section>

            <section>
                <h2>Açık kaynak</h2>
                <p>
                    Rozet açık kaynaktır; sitenin ne yaptığını kaynak koddan
                    doğrudan görebilirsin.
                </p>
            </section>

            <section>
                <h2>İletişim</h2>
                <p>
                    Soru ve talepler için
                    <a :href="issuesUrl" target="_blank" rel="noopener noreferrer">GitHub üzerinden bir kayıt (issue) açabilirsin</a>.
                </p>
            </section>
        </main>

        <Footer />
    </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

import { isMobileDevice } from "~/utils/deviceDetection";

const issuesUrl = "https://github.com/Ozkan-Gunduz/for-the-badge/issues/new/choose";

const isMobile = computed(() =>
{
    if (import.meta.client)
    {
        return isMobileDevice();
    }

    return false;
});

useSeoMeta({
    title: "Gizlilik - Rozet",
    description: "Rozet hangi verileri işliyor: üyelik yok, takip çerezi yok, rozetler adresteki parametrelerden üretilir.",
});

definePageMeta({ layout: false });
</script>

<style scoped>
.privacy-page {
    min-height: 100vh;
    background: #ffffff;
}

.privacy-content {
    max-width: 760px;
    margin: 0 auto;
    padding: 3rem 1.5rem 6rem;
    color: #1f2937;
}

.privacy-content section + section {
    margin-top: 2.25rem;
}

.privacy-content h2 {
    font-size: 1.25rem;
    font-weight: 700;
    margin-bottom: 0.75rem;
    color: #111827;
}

.privacy-content p {
    font-size: 1rem;
    line-height: 1.75;
    color: #374151;
}

.privacy-content code {
    font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
    font-size: 0.9em;
    background: #f3f4f6;
    padding: 0.1rem 0.35rem;
    border-radius: 4px;
}

.privacy-content a {
    color: #e30a17;
    text-decoration: underline;
    text-underline-offset: 2px;
}
</style>
