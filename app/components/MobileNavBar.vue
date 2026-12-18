<template>
    <div class="mobile-nav-wrapper">
        <!-- Top Bar -->
        <header class="mobile-top-bar">
            <NuxtLink to="/" class="top-bar-logo">
                <img src="/logo_black.svg" alt="Rozet logosu" class="logo-img">
            </NuxtLink>
            
            <button class="top-bar-menu" @click="showMenu = true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z" />
                </svg>
            </button>
        </header>

        <!-- Bottom Navigation -->
        <nav class="mobile-bottom-nav">
            <NuxtLink to="/" class="nav-item" :class="{ active: currentRoute === '/' }">
                <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z" />
                </svg>
                <span class="nav-label">Ana Sayfa</span>
            </NuxtLink>

            <NuxtLink to="/generator" class="nav-item" :class="{ active: currentRoute === '/generator' }">
                <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" />
                </svg>
                <span class="nav-label">Oluşturucu</span>
            </NuxtLink>

            <NuxtLink to="/badges" class="nav-item" :class="{ active: currentRoute === '/badges' }">
                <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5,3H19A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" />
                </svg>
                <span class="nav-label">Rozetler</span>
            </NuxtLink>

            <NuxtLink to="/api" class="nav-item" :class="{ active: currentRoute === '/api' }">
                <svg class="nav-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,6H21V8H3V6M3,16H21V18H3V16M3,11H21V13H3V11Z" />
                </svg>
                <span class="nav-label">API</span>
            </NuxtLink>
        </nav>

        <!-- Menu Slide-up -->
        <Transition name="menu">
            <div v-if="showMenu" class="menu-overlay" @click="showMenu = false">
                <div class="menu-sheet" @click.stop>
                    <div class="menu-handle"></div>
                    
                    <!-- Logo Section -->
                    <div class="menu-logo-section">
                        <div class="menu-logo-badge">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                            </svg>
                        </div>
                        <h3>Rozet</h3>
                        <p>README rozetleri, Türkçe</p>
                    </div>

                    <!-- Menu Items -->
                    <div class="menu-items">
                        <NuxtLink to="/" class="menu-item" @click="showMenu = false">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z" />
                            </svg>
                            <span>Ana Sayfa</span>
                            <svg class="menu-arrow" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" />
                            </svg>
                        </NuxtLink>

                        <NuxtLink to="/generator" class="menu-item" @click="showMenu = false">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" />
                            </svg>
                            <span>Rozet Oluşturucu</span>
                            <svg class="menu-arrow" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" />
                            </svg>
                        </NuxtLink>

                        <NuxtLink to="/badges" class="menu-item" @click="showMenu = false">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M5,3H19A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" />
                            </svg>
                            <span>Rozetlere Göz At</span>
                            <svg class="menu-arrow" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" />
                            </svg>
                        </NuxtLink>

                        <NuxtLink to="/api" class="menu-item" @click="showMenu = false">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M3,6H21V8H3V6M3,16H21V18H3V16M3,11H21V13H3V11Z" />
                            </svg>
                            <span>API Dokümanı</span>
                            <svg class="menu-arrow" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" />
                            </svg>
                        </NuxtLink>

                    </div>
                </div>
            </div>
        </Transition>

    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const showMenu = ref(false);

// Current route
const currentRoute = computed(() => route.path);

</script>

<style scoped>
.mobile-nav-wrapper {
    position: relative;
}

/* Top Bar */
.mobile-top-bar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 56px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 1rem;
    z-index: 100;
}

.top-bar-logo {
    display: flex;
    align-items: center;
}

.logo-img {
    height: 28px;
    width: auto;
}

.top-bar-menu {
    background: none;
    border: none;
    padding: 0.5rem;
    color: #000000;
    cursor: pointer;
}

/* Bottom Navigation */
.mobile-bottom-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 64px;
    background: white;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: space-around;
    align-items: center;
    z-index: 100;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
}

.nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    padding: 0.5rem 1rem;
    color: #9ca3af;
    text-decoration: none;
    transition: all 0.2s;
    flex: 1;
}

.nav-icon {
    transition: all 0.2s;
}

.nav-label {
    font-size: 0.75rem;
    font-weight: 600;
    transition: all 0.2s;
}

.nav-item.active {
    color: #000000;
}

.nav-item.active .nav-icon {
    transform: scale(1.1);
}

.nav-item:active {
    transform: scale(0.95);
}

/* Menu Overlay */
.menu-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 200;
    display: flex;
    align-items: flex-end;
}

.menu-sheet {
    width: 100%;
    background: white;
    border-radius: 24px 24px 0 0;
    padding: 1rem;
    max-height: 80vh;
    overflow-y: auto;
}

.menu-handle {
    width: 40px;
    height: 4px;
    background: #d1d5db;
    border-radius: 2px;
    margin: 0 auto 1.5rem;
}

/* User Section */
.menu-user-section {
    display: flex;
    gap: 1rem;
    align-items: center;
    padding: 1rem;
    background: linear-gradient(135deg, #000000 0%, #000000 100%);
    border-radius: 16px;
    margin-bottom: 1rem;
    color: white;
}

/* Logo Section (Unauthenticated) */
.menu-logo-section {
    text-align: center;
    padding: 1.5rem 1rem;
    margin-bottom: 1rem;
}

.menu-logo-badge {
    width: 64px;
    height: 64px;
    background: linear-gradient(135deg, #000000 0%, #000000 100%);
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    color: white;
}

.menu-logo-section h3 {
    font-size: 1.5rem;
    font-weight: 800;
    color: #1f2937;
    margin: 0 0 0.25rem;
}

.menu-logo-section p {
    font-size: 0.875rem;
    color: #6b7280;
    margin: 0;
}

.menu-avatar {
    width: 56px;
    height: 56px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.menu-user-info {
    flex: 1;
}

.menu-account-id {
    font-size: 1rem;
    font-weight: 700;
    font-family: monospace;
    margin-bottom: 0.25rem;
}

.menu-credits {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    opacity: 0.9;
}

/* Menu Items */
.menu-items {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.menu-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem;
    background: #f9fafb;
    border: none;
    border-radius: 12px;
    text-decoration: none;
    color: #1f2937;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    width: 100%;
    text-align: left;
}

.menu-item:active {
    transform: scale(0.98);
    background: #f3f4f6;
}

.menu-item svg {
    color: #6b7280;
    flex-shrink: 0;
}

.menu-item span {
    flex: 1;
}

.menu-arrow {
    opacity: 0.5;
}

.menu-item.admin {
    background: linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(185, 28, 28, 0.1) 100%);
    color: #dc2626;
    border-left: 3px solid #dc2626;
}

.menu-item.admin svg {
    color: #dc2626;
}

.menu-item.awards {
    background: linear-gradient(135deg, rgba(251, 191, 36, 0.1) 0%, rgba(217, 119, 6, 0.1) 100%);
    color: #d97706;
    border-left: 3px solid #f59e0b;
}

.menu-item.awards svg {
    color: #f59e0b;
}

.awards-menu-text {
    display: inline-flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
}

.awards-menu-title {
    font-weight: 800;
}

.awards-menu-badge {
    width: fit-content;
    font-size: 0.65rem;
    font-weight: 900;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 0.15rem 0.4rem;
    border-radius: 999px;
    background: rgba(251, 191, 36, 0.18);
    border: 1px solid rgba(245, 158, 11, 0.25);
    color: #b45309;
}

.menu-item.removebg svg:first-child {
    color: #2563eb;
}

.removebg-menu-text {
    display: inline-flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
}

.removebg-menu-title {
    font-weight: 800;
    color: #1d4ed8;
}

.removebg-menu-badge {
    width: fit-content;
    font-size: 0.65rem;
    font-weight: 900;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 0.15rem 0.4rem;
    border-radius: 999px;
    background: rgba(37, 99, 235, 0.12);
    border: 1px solid rgba(37, 99, 235, 0.25);
    color: #1d4ed8;
}

.menu-item.logout {
    background: transparent;
    color: #ef4444;
}

.menu-item.logout svg {
    color: #ef4444;
}

.menu-divider {
    height: 1px;
    background: #e5e7eb;
    margin: 0.5rem 0;
}

/* Transitions */
.menu-enter-active,
.menu-leave-active {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.menu-enter-from,
.menu-leave-to {
    opacity: 0;
}

.menu-enter-from .menu-sheet,
.menu-leave-to .menu-sheet {
    transform: translateY(100%);
}
</style>
