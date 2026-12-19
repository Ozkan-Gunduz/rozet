<template>
    <div class="stats-strip">
        <StatBadge :value="BADGE_COUNT" :label="$t('stats_badges')" :colors="['#E30A17', '#A50010']" />
        <StatBadge :value="ICON_COUNT" :label="$t('stats_icons')" :colors="['#389AD5', '#2674A4']" :delay="150" />
        <StatBadge :value="Infinity" :label="$t('stats_fun')" :colors="['#8B5CF6', '#6D28D9']" />
    </div>
</template>

<script setup lang="ts">
import { BADGE_COUNT } from "#shared/data/badgeCount.generated";
import { ICON_COUNT } from "#shared/data/iconCount.generated";
</script>

<style scoped>
.stats-strip {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
    margin-top: 2rem;
}
</style>
