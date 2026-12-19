<template>
    <div class="badges-page">
        <!-- Desktop Navigation -->
        <NavBar v-if="!isMobile" />

        <!-- Mobile Navigation -->
        <MobileNavBar v-if="isMobile" />

        <SubPageHeader
            :title="$t('badges_title')"
            :subtitle="$t('badges_subtitle', { count: allBadges.length })"
        >
            <div class="search-wrapper">
                <svg
                    class="search-icon"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" />
                </svg>
                <input
                    v-model="searchQuery"
                    type="text"
                    :placeholder="$t('search_badges')"
                    class="search-input"
                >
            </div>

            <p v-if="searchQuery.trim()" class="results-count">
                {{ $t('results_count', totalResults) }}
            </p>
        </SubPageHeader>

        <div class="badges-container">
            <!-- Filter Buttons -->
            <div v-if="!isLoadingBadges && !badgesError" class="filter-buttons">
                <button
                    :class="['filter-btn', { active: showOfficial }]"
                    @click="showOfficial = !showOfficial"
                >
                    <div class="filter-icon official-icon">
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" />
                        </svg>
                    </div>
                    <div class="filter-text">
                        <span class="filter-label">{{ $t('official') }}</span>
                        <span class="filter-description">{{ $t('curated_collection') }}</span>
                    </div>
                    <span class="badge-count">{{ allBadges.length }}</span>
                </button>
            </div>

            <div v-if="isLoadingBadges" class="loading-state">
                <div class="spinner" />
                <p>{{ $t('loading_badges') }}</p>
            </div>

            <div v-else-if="badgesError" class="error-state">
                <svg
                    width="64"
                    height="64"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M13,14H11V10H13M13,18H11V16H13M1,21H23L12,2L1,21Z" />
                </svg>
                <h2>{{ $t('error_loading_badges') }}</h2>
                <p>{{ badgesError }}</p>
            </div>

            <div v-else-if="totalResults === 0 && searchQuery.trim()" class="no-results">
                <svg
                    width="64"
                    height="64"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" />
                </svg>
                <h2>{{ $t('no_badges_found') }}</h2>
                <p>{{ $t('try_a_different_search_term') }}</p>
            </div>

            <div v-else>
                <!-- Unified Badges Grid -->
                <div class="badges-grid unified-grid">
                    <!-- Official Badges -->
                    <div
                        v-for="badge in sortedOfficialBadges"
                        v-show="showOfficial"
                        :key="'official-' + badge.path"
                        class="badge-card"
                    >
                        <div class="badge-type-indicator verified">
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" />
                            </svg>
                        </div>
                        <div class="badge-image">
                            <img :src="badgeSrc(badge)" :alt="badge.name">
                        </div>
                        <div class="badge-info">
                            <p class="badge-name">
                                {{ badge.name }}
                            </p>
                            <div class="badge-actions">
                                <button class="action-btn action-btn--text" :title="$t('download_png_hint')" @click="downloadPng(badge)">
                                    PNG
                                </button>
                                <button class="action-btn" :title="$t('download_svg')" @click="downloadBadge(badge)">
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" />
                                    </svg>
                                </button>
                                <button class="action-btn" :title="$t('copy_markdown')" @click="copyBadgeMarkdown(badge)">
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" />
                                    </svg>
                                </button>
                                <button class="action-btn" :title="$t('copy_url')" @click="copyBadgeURL(badge)">
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path d="M10.59,13.41C11,13.8 11,14.44 10.59,14.83C10.2,15.22 9.56,15.22 9.17,14.83C7.22,12.88 7.22,9.71 9.17,7.76L12.71,4.22C14.66,2.27 17.83,2.27 19.78,4.22C21.73,6.17 21.73,9.34 19.78,11.29L18.29,12.78C18.3,11.96 18.17,11.14 17.89,10.36L18.36,9.88C19.54,8.71 19.54,6.81 18.36,5.64C17.19,4.46 15.29,4.46 14.12,5.64L10.59,9.17C9.41,10.34 9.41,12.24 10.59,13.41M13.41,9.17C13.8,8.78 14.44,8.78 14.83,9.17C16.78,11.12 16.78,14.29 14.83,16.24L11.29,19.78C9.34,21.73 6.17,21.73 4.22,19.78C2.27,17.83 2.27,14.66 4.22,12.71L5.71,11.22C5.7,12.04 5.83,12.86 6.11,13.65L5.64,14.12C4.46,15.29 4.46,17.19 5.64,18.36C6.81,19.54 8.71,19.54 9.88,18.36L13.41,14.83C14.59,13.66 14.59,11.76 13.41,10.59C13,10.2 13,9.56 13.41,9.17Z" />
                                    </svg>
                                </button>
                                <template v-if="badge.recipe">
                                    <button
                                        class="action-btn"
                                        :class="{ active: openPicker === badge.filename }"
                                        :title="$t('change_colors')"
                                        @click="togglePicker(badge)"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" />
                                        </svg>
                                    </button>
                                    <NuxtLinkLocale class="action-btn" :to="generatorLink(badge)" :title="$t('customize_in_generator')">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" />
                                        </svg>
                                    </NuxtLinkLocale>
                                </template>
                            </div>
                            <div v-if="badge.recipe && openPicker === badge.filename" class="color-picker">
                                <label v-for="(color, index) in badge.recipe.colors" :key="index" class="color-swatch">
                                    <span>{{ $t('panel_n', { n: index + 1 }) }}</span>
                                    <input
                                        type="color"
                                        :value="panelColor(badge, index)"
                                        @input="setPanelColor(badge, index, ($event.target as HTMLInputElement).value)"
                                    >
                                </label>
                                <button class="reset-colors" @click="resetColors(badge)">{{ $t('reset_colors') }}</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        <Footer />

        <!-- Toast Notification -->
        <Toast
            :show="toast.show"
            :message="toast.message"
            :type="toast.type"
            @close="toast.show = false"
        />
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";

import { isMobileDevice } from "~/utils/deviceDetection";
import { downloadBadgePng } from "~/utils/badgePng";

const { t, locale } = useI18n();

interface BadgeRecipe {
    labels: string[];
    colors: string[];
    textColors: string[];
    lang: "tr" | "en";
    icon?: string;
    iconPanel?: number;
}

interface Badge {
    name: string;
    path: string;
    filename: string;
    lang?: "tr" | "en";
    recipe?: BadgeRecipe;
}

// ---- recolouring (badges built from a recipe) ----
const openPicker = ref<string | null>(null);
const customColors = ref<Record<string, string[]>>({});

function togglePicker(badge : Badge)
{
    openPicker.value = openPicker.value === badge.filename ? null : badge.filename;
}

function panelColor(badge : Badge, index : number) : string
{
    return customColors.value[badge.filename]?.[index] ?? badge.recipe!.colors[index]!;
}

function setPanelColor(badge : Badge, index : number, color : string)
{
    const colors = [...(customColors.value[badge.filename] ?? badge.recipe!.colors)];
    colors[index] = color;
    customColors.value = { ...customColors.value, [badge.filename]: colors };
}

function resetColors(badge : Badge)
{
    const { [badge.filename]: _removed, ...rest } = customColors.value;
    customColors.value = rest;
}

/** The static badge, or /r/<file>?c=... when its colours were changed. */
function badgeSrc(badge : Badge) : string
{
    const custom = customColors.value[badge.filename];
    if (!badge.recipe || !custom)
    {
        return badge.path;
    }
    const changed = custom.map((color, index) =>
        color.toLowerCase() === badge.recipe!.colors[index]!.toLowerCase() ? "" : color.replace(/^#/, ""));
    if (changed.every(color => color === ""))
    {
        return badge.path;
    }
    return `/r/${badge.filename}?c=${changed.join(",").replace(/,+$/, "")}`;
}

/** Opens the badge in the generator, with its text, colours and icon filled in. */
function generatorLink(badge : Badge)
{
    const recipe = badge.recipe!;
    const panelNames = ["primary", "secondary", "tertiary"];
    const query : Record<string, string> = {
        panels: String(recipe.labels.length),
        lang: recipe.lang,
    };
    recipe.labels.forEach((label, index) =>
    {
        const panel = panelNames[index]!;
        query[`${panel}Label`] = label;
        query[`${panel}BGColor`] = panelColor(badge, index);
        query[`${panel}TextColor`] = recipe.textColors[index] ?? "#FFFFFF";
    });
    if (recipe.icon)
    {
        const panel = panelNames[recipe.iconPanel ?? 0]!;
        query[`${panel}Icon`] = recipe.icon;
        query[`${panel}IconColor`] = recipe.textColors[recipe.iconPanel ?? 0] ?? "#FFFFFF";
    }
    return { path: "/generator", query };
}

// Mobile detection based on user agent
const isMobile = computed(() =>
{
    if (import.meta.client)
    {
        return isMobileDevice();
    }

    return false;
});

// Dynamically loaded badges
const allBadges = ref<Badge[]>([]);
const isLoadingBadges = ref(true);
const badgesError = ref<string | null>(null);

// Filter state
const showOfficial = ref(true);

// Load badges on mount
onMounted(async () =>
{
    try
    {
        const response = await $fetch("/api/badges/list");
        if (response.success && response.badges)
        {
            allBadges.value = response.badges;
        }
        else
        {
            badgesError.value = response.error || t("badges_load_failed");
        }
    }
    catch (error)
    {
        console.error("Error fetching badges:", error);
        badgesError.value = t("badges_load_failed");
    }
    finally
    {
        isLoadingBadges.value = false;
    }

    // Scroll to badge if hash is present
    if (import.meta.client && window.location.hash)
    {
        // Wait a bit for Vue to render the badges
        setTimeout(() =>
        {
            const badgeId = window.location.hash.substring(1); // Remove the #
            const element = document.querySelector(`[data-badge-id="${badgeId}"]`);
            if (element)
            {
                element.scrollIntoView({ behavior: "smooth", block: "center" });
                // Add a highlight effect
                element.classList.add("highlight-badge");
                setTimeout(() =>
                {
                    element.classList.remove("highlight-badge");
                }, 2000);
            }
        }, 500);
    }
});

const searchQuery = ref("");

const toast = ref({
    show: false,
    message: "",
    type: "success" as "success" | "error" | "info" | "warning",
});

const filteredBadges = computed(() =>
{
    if (!searchQuery.value.trim())
    {
        return allBadges.value;
    }

    const query = searchQuery.value.toLocaleLowerCase("tr");

    return allBadges.value.filter((badge) => badge.name.toLocaleLowerCase("tr").includes(query)
        || badge.filename.toLocaleLowerCase("tr").includes(query)
    );
});

const PINNED_TR = ["ataturkun-izindeyiz.svg"];

const sortedOfficialBadges = computed(() =>
{
    // On the Turkish site the Turkish collection comes first, led by the pinned badges
    const preferred = locale.value === "en" ? "en" : "tr";
    return [...filteredBadges.value].sort((a, b) =>
    {
        const rank = (badge : Badge) =>
        {
            if (preferred === "tr" && PINNED_TR.includes(badge.filename))
            {
                return -1;
            }
            return badge.lang === preferred ? 0 : 1;
        };
        return rank(a) - rank(b) || a.name.localeCompare(b.name, locale.value);
    });
});

const totalResults = computed(() =>
{
    return filteredBadges.value.length;
});

function downloadBadge(badge : Badge)
{
    const a = document.createElement("a");
    a.href = badgeSrc(badge);
    a.download = badge.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    toast.value = {
        show: true,
        message: t("toast_badge_downloaded"),
        type: "success",
    };
}

async function downloadPng(badge : Badge)
{
    try
    {
        await downloadBadgePng(badgeSrc(badge), badge.filename);
        toast.value = { show: true, message: t("toast_png_downloaded"), type: "success" };
    }
    catch
    {
        toast.value = { show: true, message: t("toast_png_failed"), type: "error" };
    }
}

function copyBadgeMarkdown(badge : Badge)
{
    const url = `${window.location.origin}${badgeSrc(badge)}`;
    const md = `[![${badge.name}](${url})](${window.location.origin})`;
    navigator.clipboard.writeText(md).then(() =>
    {
        toast.value = {
            show: true,
            message: t("toast_markdown_copied"),
            type: "success",
        };
    }).catch(() =>
    {
        toast.value = {
            show: true,
            message: t("toast_markdown_failed"),
            type: "error",
        };
    });
}

function copyBadgeURL(badge : Badge)
{
    const url = `${window.location.origin}${badgeSrc(badge)}`;
    navigator.clipboard.writeText(url).then(() =>
    {
        toast.value = {
            show: true,
            message: t("toast_url_copied"),
            type: "success",
        };
    }).catch(() =>
    {
        toast.value = {
            show: true,
            message: t("toast_url_failed"),
            type: "error",
        };
    });
}

definePageMeta({ layout: false });
</script>

<style scoped>
.badges-page {
    min-height: 100vh;
    background: #fafafa;
}

/* Search Wrapper Styling */
.search-wrapper {
    position: relative;
    max-width: 600px;
    margin: 2rem auto 0;
}

.search-icon {
    position: absolute;
    left: 1.5rem;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(0, 0, 0, 0.4);
    z-index: 2;
}

.search-input {
    width: 100%;
    padding: 1.25rem 1.5rem 1.25rem 4rem;
    border: 2px solid #e5e5e5;
    border-radius: 12px;
    font-size: 1.125rem;
    outline: none;
    transition: all 0.3s;
    background: #ffffff;
    color: #000000;
}

.search-input:focus {
    border-color: #000000;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.search-input::placeholder {
    color: rgba(0, 0, 0, 0.4);
}

.results-count {
    margin-top: 1rem;
    color: #6b7280;
    font-size: 1rem;
    text-align: center;
}

/* Badges Container */
.badges-container {
    max-width: 1600px;
    margin: 0 auto;
    padding: 4rem 2rem;
}

/* Filter Buttons */
.filter-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 3rem;
    flex-wrap: wrap;
}

.filter-btn {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem 1.5rem;
    border: 2px solid #e5e5e5;
    border-radius: 12px;
    background: #ffffff;
    color: #000000;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
}

.filter-icon {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.2s ease;
}

.filter-icon.official-icon {
    background: #3b82f6;
    color: #ffffff;
}

.filter-icon.community-icon {
    background: #10b981;
    color: #ffffff;
}

.filter-text {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    flex: 1;
    text-align: left;
}

.filter-label {
    font-size: 1rem;
    font-weight: 700;
    color: #000000;
    line-height: 1.2;
}

.filter-description {
    font-size: 0.75rem;
    font-weight: 500;
    color: #666666;
    line-height: 1.2;
}

.filter-btn:hover {
    border-color: #000000;
    color: #000000;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.filter-btn.active {
    background: #000000;
    border-color: #000000;
}

.filter-btn.active .filter-label,
.filter-btn.active .filter-description {
    color: #ffffff;
}

.filter-btn.active:hover {
    background: #333333;
    border-color: #333333;
}

.badge-count {
    background: rgba(255, 255, 255, 1);
    color: #000000;
    padding: 0.25rem 0.625rem;
    border-radius: 12px;
    font-size: 0.8125rem;
    font-weight: 700;
}

.filter-btn.active .badge-count {
    background: rgba(255, 255, 255, 1);
    color: #000000;
}

.loading-state,
.error-state,
.no-results {
    text-align: center;
    padding: 6rem 2rem;
    color: #666666;
}

.loading-state .spinner {
    width: 50px;
    height: 50px;
    border: 4px solid #e5e5e5;
    border-top-color: #000000;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 2rem;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

.loading-state p {
    font-size: 1.125rem;
    color: #666666;
}

.error-state svg {
    color: #ef4444;
    margin-bottom: 2rem;
}

.error-state h2 {
    font-size: 2rem;
    color: #333333;
    margin-bottom: 0.5rem;
}

.error-state p {
    font-size: 1.125rem;
    color: #ef4444;
}

.no-results svg {
    margin-bottom: 2rem;
    opacity: 0.3;
}

.no-results h2 {
    font-size: 2rem;
    color: #333333;
    margin-bottom: 0.5rem;
}

.no-results p {
    font-size: 1.125rem;
}

/* Badge Type Info */
.badge-type-info {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 3rem;
    flex-wrap: wrap;
}

.info-card {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem 1.5rem;
    background: #ffffff;
    border: 2px solid #e5e5e5;
    border-radius: 12px;
    transition: all 0.2s ease;
}

.info-card:hover {
    border-color: #000000;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.info-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.info-text {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.info-text strong {
    font-size: 0.9375rem;
    font-weight: 700;
    color: #000000;
}

.info-text span {
    font-size: 0.8125rem;
    color: #666666;
}

.badges-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 2rem;
}

.badge-card {
    background: #ffffff;
    border-radius: 12px;
    padding: 2rem;
    border: 1px solid #e5e5e5;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
}

.badge-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
    border-color: #000000;
}

/* Badge Type Indicator */
.badge-type-indicator {
    position: absolute;
    bottom: 0.5rem;
    right: 0.5rem;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    opacity: 0.3;
    transition: all 0.2s ease;
}

.badge-type-indicator svg {
    width: 12px;
    height: 12px;
}

.badge-type-indicator.verified {
    background: #3b82f6;
    color: #ffffff;
}

.badge-type-indicator.community {
    background: #10b981;
    color: #ffffff;
}

.badge-card:hover .badge-type-indicator {
    opacity: 0.6;
}

/* Highlight animation for scrolled-to badge */
.highlight-badge {
    animation: highlightPulse 2s ease-in-out;
}

@keyframes highlightPulse {
    0%, 100% {
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
        transform: translateY(0);
    }
    50% {
        box-shadow: 0 16px 48px rgba(59, 130, 246, 0.3);
        transform: translateY(-2px);
    }
}

.badge-image {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 60px;
    margin-bottom: 1.5rem;
}

.badge-image img,
.badge-image .badge-svg {
    max-width: 100%;
    height: auto;
}

.badge-svg {
    display: flex;
    align-items: center;
    justify-content: center;
}

.badge-svg svg {
    max-width: 100%;
    height: auto;
}

.badge-info {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.badge-name {
    font-size: 0.875rem;
    color: #666666;
    text-align: center;
    min-height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.badge-actions {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
}

.action-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border: 1.5px solid #e5e5e5;
    border-radius: 8px;
    background: transparent;
    cursor: pointer;
    transition: all 0.2s;
    color: #666666;
}

.action-btn:hover {
    background: #000000;
    border-color: #000000;
    color: #ffffff;
    transform: scale(1.05);
}

.action-btn:active {
    transform: scale(0.95);
}

@media (max-width: 768px) {
    .badges-page {
        padding-bottom: 5rem;
    }

    .badges-container {
        padding: 3rem 1rem 5rem;
    }

    .badges-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
    }

    .badge-card {
        padding: 1.5rem;
    }

    .badge-image {
        min-height: 50px;
        margin-bottom: 1rem;
    }

    .badge-name {
        min-height: auto;
        font-size: 0.8125rem;
    }

    .action-btn {
        width: 36px;
        height: 36px;
    }
}
.action-btn.active {
    background: #e30a17;
    color: #ffffff;
}

.color-picker {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
    margin-top: 0.75rem;
    padding-top: 0.75rem;
    border-top: 1px solid #e5e7eb;
}

.color-swatch {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.8rem;
    color: #4b5563;
}

.color-swatch input[type="color"] {
    width: 2rem;
    height: 2rem;
    padding: 0;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    background: none;
    cursor: pointer;
}

.reset-colors {
    margin-left: auto;
    font-size: 0.8rem;
    color: #6b7280;
    background: none;
    border: none;
    text-decoration: underline;
    cursor: pointer;
}
.action-btn--text {
    width: auto;
    padding: 0 0.5rem;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.05em;
}
</style>