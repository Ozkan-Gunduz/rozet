<template>
    <nav v-if="!isMobileDevice" class="navbar">
        <div class="nav-container">
            <NuxtLinkLocale to="/" class="nav-brand" :aria-label="$t('rozet_home')">
                <img
                    src="/logo_black.svg"
                    :alt="$t('rozet_logo')"
                    class="logo"
                >
            </NuxtLinkLocale>

            <div
                class="nav-links"
                :class="{ active: mobileMenuOpen }"
            >
                <NuxtLinkLocale
                    to="/"
                    class="nav-link"
                >{{ $t('home') }}</NuxtLinkLocale>
                <NuxtLinkLocale
                    to="/generator"
                    class="nav-link"
                >{{ $t('generator') }}</NuxtLinkLocale>
                <NuxtLinkLocale
                    to="/badges"
                    class="nav-link"
                >{{ $t('view_all_badges') }}</NuxtLinkLocale>
                <NuxtLinkLocale
                    to="/api"
                    class="nav-link"
                >{{ $t('api') }}</NuxtLinkLocale>
                <NuxtLink
                    :to="switchLocalePath(otherLocale)"
                    class="nav-link lang-switch"
                    :hreflang="otherLocale"
                    :lang="otherLocale"
                >{{ $t('switch_to_other_language') }}</NuxtLink>
            </div>

            <button
                class="mobile-toggle"
                :class="{ active: mobileMenuOpen }"
                @click="mobileMenuOpen = !mobileMenuOpen"
            >
                <span />
                <span />
                <span />
            </button>
        </div>
    </nav>
</template>

<script setup>
import { ref, computed } from "vue";
import { isMobileDevice as checkMobile } from '~/utils/deviceDetection';

// Mobile detection - check at script level to prevent flash
const isMobileDevice = ref(false);

if (import.meta.client) {
    isMobileDevice.value = checkMobile();
}

// Mobile menu state
const mobileMenuOpen = ref(false);

// Language switcher: same page in the other language
const { locale } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const otherLocale = computed(() => (locale.value === "tr" ? "en" : "tr"));
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 12px;
  z-index: 1000;
  padding: 0.5rem 1.25rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 1200px;
  min-width: fit-content;
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  min-width: fit-content;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: 800;
  color: #333;
  text-decoration: none;
}

.logo {
  width: 10rem;
  height: auto;
}

.brand-name {
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.nav-link {
  color: #6b7280;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  position: relative;
  white-space: nowrap;
}

.nav-link:hover {
  color: #1f2937;
  background: rgba(31, 41, 55, 0.08);
}

.removebg-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  color: #2563eb;
  font-weight: 600;
}

.removebg-link:hover {
  color: #1d4ed8;
  background: rgba(37, 99, 235, 0.08);
}

.nav-new-badge {
  background: #2563eb;
  color: #ffffff;
  font-size: 0.5625rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  line-height: 1;
  padding: 0.1875rem 0.375rem;
  border-radius: 9999px;
}

.awards-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #d97706;
  font-weight: 600;
}

.awards-text {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 0.4rem;
  line-height: 1;
}

.awards-title {
  font-weight: 700;
}

.awards-sub-badge {
  width: fit-content;
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.15rem 0.35rem;
  border-radius: 999px;
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.18) 0%, rgba(245, 158, 11, 0.18) 100%);
  border: 1px solid rgba(245, 158, 11, 0.25);
  color: #b45309;
}

.awards-link svg {
  color: #f59e0b;
  filter: drop-shadow(0 1px 2px rgba(245, 158, 11, 0.3));
}

.awards-link:hover {
  color: #b45309;
  background: rgba(245, 158, 11, 0.1);
}

.awards-link:hover svg {
  color: #d97706;
}

.nav-cta {
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.nav-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.nav-cta-plain {
  background: #1f2937;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  font-size: 0.875rem;
  white-space: nowrap;
}

.nav-cta-plain:hover {
  background: #374151;
  transform: translateY(-1px);
}

.analyze-btn {
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
  color: white !important;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  text-decoration: none;
  font-size: 0.875rem;
  white-space: nowrap;
  border: none;
  cursor: pointer;
}

.analyze-btn:hover {
  background: linear-gradient(135deg, #111827 0%, #000000 100%);
  transform: translateY(-1px);
}

.viewer-btn {
  background: rgba(31, 41, 55, 0.1);
  color: #1f2937 !important;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  text-decoration: none;
  font-size: 0.875rem;
  white-space: nowrap;
  border: 1px solid rgba(31, 41, 55, 0.2);
}

.viewer-btn:hover {
  background: rgba(31, 41, 55, 0.15);
  border-color: rgba(31, 41, 55, 0.3);
  transform: translateY(-1px);
}

/* Authenticated User Interface */
.nav-user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.nav-credits {
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
  color: white;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
}

.nav-dropdown {
  position: relative;
}

.nav-user-btn {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: rgba(31, 41, 55, 0.1);
  border: 1px solid rgba(31, 41, 55, 0.2);
  color: #1f2937;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  font-size: 0.875rem;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.nav-user-btn:hover {
  background: rgba(31, 41, 55, 0.15);
  border-color: rgba(31, 41, 55, 0.3);
}

.nav-dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  min-width: 200px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.2s ease;
  z-index: 1000;
}

.nav-dropdown-menu.active {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.nav-dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  width: 100%;
  text-align: left;
  border: none;
  background: none;
  color: #374151;
  text-decoration: none;
  font-size: 0.875rem;
  transition: background-color 0.2s ease;
  cursor: pointer;
}

.nav-dropdown-item:hover {
  background: #f9fafb;
}

.nav-dropdown-item:first-child {
  border-top-left-radius: 7px;
  border-top-right-radius: 7px;
}

.nav-dropdown-item:last-child {
  border-bottom-left-radius: 7px;
  border-bottom-right-radius: 7px;
}

.nav-dropdown-item svg {
  color: #6b7280;
}

.admin-portal-link {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.1) 0%, rgba(185, 28, 28, 0.1) 100%);
  color: #dc2626;
  border-left: 3px solid #dc2626;
}

.admin-portal-link:hover {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(185, 28, 28, 0.15) 100%);
}

.admin-portal-link svg {
  color: #dc2626;
}

.nav-dropdown-divider {
  height: 1px;
  background: #e5e7eb;
  margin: 0.5rem 0;
}

.awards-nav-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
}

.awards-countdown-badge {
  display: flex;
  gap: 0.15rem;
  padding: 0.125rem 0.25rem;
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.12) 0%, rgba(245, 158, 11, 0.12) 100%);
  border-radius: 4px;
  border: 1px solid rgba(245, 158, 11, 0.15);
}

.awards-countdown-badge .countdown-value {
  font-size: 0.5625rem;
  font-weight: 600;
  color: #d97706;
  background: white;
  padding: 0.0625rem 0.25rem;
  border-radius: 2px;
  min-width: 22px;
  text-align: center;
  box-shadow: 0 0.5px 1px rgba(0, 0, 0, 0.08);
  white-space: nowrap;
  line-height: 1;
}

.nav-mobile-header {
  display: none;
}

.mobile-toggle {
  display: none;
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  gap: 4px;
}

.mobile-toggle span {
  width: 25px;
  height: 3px;
  background: #333;
  transition: all 0.3s ease;
  border-radius: 2px;
}

.mobile-toggle.active span:nth-child(1) {
  transform: rotate(45deg) translate(6px, 6px);
}

.mobile-toggle.active span:nth-child(2) {
  opacity: 0;
}

.mobile-toggle.active span:nth-child(3) {
  transform: rotate(-45deg) translate(6px, -6px);
}

@media (max-width: 768px) {
  .navbar {
    top: 1rem;
    left: 1rem;
    right: 1rem;
    transform: none;
    max-width: none;
    width: auto;
  }
  
  .mobile-toggle {
    display: flex;
    z-index: 1002;
  }

  .nav-links {
    position: absolute;
    top: calc(100% + 1rem);
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(20px);
    flex-direction: column;
    padding: 1.5rem;
    gap: 1rem;
    transform: translateY(-10px);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    border-radius: 16px;
    border: 1px solid rgba(0, 0, 0, 0.08);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
    z-index: 1001;
  }

  .nav-links.active {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  /* Mobile nav links styling */
  .nav-link {
    padding: 0.75rem 0;
    margin: 0;
    display: flex;
    align-items: center;
    font-size: 1rem;
    color: #374151;
    border-bottom: 1px solid #f1f5f9;
  }

  .nav-link::after {
    display: none;
  }

  .nav-link:hover {
    color: #667eea;
  }

  .analyze-btn, .viewer-btn {
    margin: 0.5rem 0;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    text-align: center;
    justify-content: center;
  }

  .nav-cta-plain {
    margin: 0.5rem 0;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    text-align: center;
    justify-content: center;
  }

  .nav-user-info {
    flex-direction: column;
    width: 100%;
    gap: 1rem;
    align-items: stretch;
    border-top: 1px solid #f1f5f9;
    padding-top: 1rem;
    margin-top: 1rem;
  }

  .nav-credits {
    text-align: center;
    padding: 0.75rem 1rem;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 700;
  }

  .nav-dropdown-menu {
    position: static;
    opacity: 1;
    visibility: visible;
    transform: none;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    border: 1px solid rgba(102, 126, 234, 0.2);
    background: rgba(102, 126, 234, 0.03);
    border-radius: 12px;
    margin-top: 0.75rem;
    display: block;
  }

  .nav-dropdown-menu:not(.active) {
    display: none;
  }

  .nav-dropdown-menu.active {
    display: block;
  }

  .nav-dropdown-item {
    padding: 1rem;
    font-size: 1rem;
    border-bottom: 1px solid #e5e7eb;
    gap: 0.75rem;
  }

  .nav-dropdown-item:hover {
    background: rgba(102, 126, 234, 0.08);
    color: #667eea;
  }

  .nav-user-btn {
    justify-content: center;
    padding: 1rem;
    background: rgba(102, 126, 234, 0.08);
    border: 1px solid rgba(102, 126, 234, 0.3);
    border-radius: 12px;
    font-size: 1rem;
    color: #667eea;
    font-weight: 600;
  }

  .nav-user-btn:hover {
    background: rgba(102, 126, 234, 0.15);
    color: #5a67d8;
    border-color: rgba(102, 126, 234, 0.5);
  }
}
.lang-switch {
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 0.35rem 0.75rem;
}
</style>