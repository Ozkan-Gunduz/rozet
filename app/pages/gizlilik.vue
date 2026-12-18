<template>
    <div class="privacy-page">
        <NavBar v-if="!isMobile" />
        <MobileNavBar v-if="isMobile" />

        <SubPageHeader
            :title="$t('privacy')"
            :subtitle="$t('what_data_rozet_processes_in_short')"
        />

        <main class="privacy-content">
            <section>
                <h2>{{ $t('in_short') }}</h2>
                <p>
                    {{ $t('rozet_has_no_sign_up_login_payments_or') }}
                </p>
            </section>

            <section>
                <h2>{{ $t('how_are_badges_made') }}</h2>
                <p>
                    {{ $t('a_badge_s_text_and_colors_come_from_the') }}
                    <code>/api/badges/generate?primaryLabel=çay ile</code>{{ $t('these_parameters_are_not_stored_in_a') }}
                </p>
            </section>

            <section>
                <h2>{{ $t('hosting_and_server_logs') }}</h2>
                <p>
                    {{ $t('the_site_runs_on_cloudflare_as_with_any') }}
                </p>
            </section>

            <section>
                <h2>{{ $t('cookies') }}</h2>
                <p>
                    {{ $t('we_use_no_advertising_analytics_or') }}
                </p>
            </section>

            <section>
                <h2>{{ $t('open_source') }}</h2>
                <p>
                    {{ $t('rozet_is_open_source_you_can_see_exactly') }}
                </p>
            </section>

            <section>
                <h2>{{ $t('contact') }}</h2>
                <p>
                    {{ $t('for_questions_and_requests') }}
                    <a :href="issuesUrl" target="_blank" rel="noopener noreferrer">{{ $t('open_an_issue_on_github') }}</a>.
                </p>
            </section>
        </main>

        <Footer />
    </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

import { isMobileDevice } from "~/utils/deviceDetection";

const { t } = useI18n();

const issuesUrl = "https://github.com/Ozkan-Gunduz/rozet/issues/new/choose";

const isMobile = computed(() =>
{
    if (import.meta.client)
    {
        return isMobileDevice();
    }

    return false;
});

useSeoMeta({
    title: () => t("privacy_title"),
    description: () => t("privacy_description"),
});

definePageMeta({
    layout: false,
    // Turkish /gizlilik, English /en/privacy
    i18n: { paths: { en: "/privacy" } },
});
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
