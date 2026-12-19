/* eslint-disable nuxt/nuxt-config-keys-order */
import fs from "node:fs";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig(
    {
        modules: [
            "@nuxt/eslint",
            "nuxt-security",
            "@nuxtjs/i18n",
            // @nuxtjs/seo v6 bundles robots, sitemap, skew protection and the rest
            "@nuxtjs/seo",
        ],
        ssr: true,
        app: {
            head: {
                title: "README rozetleri, Türkçe",
                htmlAttrs: { lang: "tr" },
                meta: [],
                link: [],
            },
        },
        prerender: false,
        devtools: { enabled: true },
        debug: process.env.NODE_ENV === "development",
        css: ["~/assets/css/scroll-improvements.css"],

        // Route-specific security rules and rendering modes
        routeRules: {
            ...(process.env.NODE_ENV === "development" ? { ["/__nuxt_devtools__/**"]: { security: false }, ["/_nuxt/**"]: { security: false } } : {}),

            // === RENDERING MODES ===
            ["/"]: { prerender: false },

            ["/images/badges/**"]: {
                redirect: {
                    to: "/badges/**",
                    statusCode: 301,
                },
            },
            // Badges are embedded in READMEs and other sites: allow cross-origin
            // embedding and skip per-IP rate limiting (GitHub's Camo proxy
            // fetches every README image from a small set of IPs).
            ["/api/badges/generate"]: {
                security: {
                    rateLimiter: false,
                    headers: { crossOriginResourcePolicy: "cross-origin" },
                },
            },
            ["/r/**"]: {
                security: {
                    rateLimiter: false,
                    headers: { crossOriginResourcePolicy: "cross-origin" },
                },
            },
            ["/b/**"]: {
                security: {
                    rateLimiter: false,
                    headers: { crossOriginResourcePolicy: "cross-origin" },
                },
            },
            ["/badges/**"]: {
                security: {
                    rateLimiter: false,
                    headers: { crossOriginResourcePolicy: "cross-origin" },
                },
            },
        },
        sourcemap: process.env.NODE_ENV === "development",
        compatibilityDate: "2025-07-15",
        nitro: {
            preset: "cloudflare-module",
            experimental: {
                wasm: true,
                openAPI: true,
            },
            cloudflare: {
                pages: {
                    routes: {
                        exclude: ["/api/*"],
                    },
                },
            },
            compatibilityFlags: ["nodejs_compat"],
        },
        vite: { server: { watch: { usePolling: true } } },
        devServer: {
            https: !(fs.existsSync("./key.pem") && fs.existsSync("./cert.pem"))
                ? false
                : {
                    key: "./key.pem",
                    cert: "./cert.pem",
                },
            port: 3000,
            host: "localhost",
        },
        eslint: {
            config: {
                stylistic: {
                    indent: 4,
                    semi: true,
                    quotes: "double",
                    jsx: false,
                    braceStyle: "allman",
                    arrowParens: true,
                    commaDangle: "only-multiline",
                    quoteProps: "consistent-as-needed",
                    blockSpacing: false,
                    severity: "warn",
                },
            },
        },
        security:
        {
            // Enhanced security mode - start with false, can enable later
            strict: false,

            // Comprehensive security headers
            headers:
            {
                crossOriginResourcePolicy: process.env.NODE_ENV === "development" ? false : "same-origin",
                crossOriginOpenerPolicy: process.env.NODE_ENV === "development" ? false : "same-origin",
                crossOriginEmbedderPolicy: process.env.NODE_ENV === "development" ? false : "credentialless",
                contentSecurityPolicy:
                {
                    ["base-uri"]: ["'none'"],
                    ["font-src"]: [
                        "'self'",
                        "https:",
                        "data:",
                    ],
                    ["form-action"]: ["'self'"],
                    ["frame-ancestors"]: ["'self'"],
                    ["img-src"]: [
                        "'self'",
                        "data:",
                        "blob:",
                        "https:",
                    ],
                    ["object-src"]: ["'none'"],
                    ["script-src-attr"]: ["'none'"],
                    ["style-src"]: [
                        "'self'",
                        "https:",
                        "'unsafe-inline'",
                    ],
                    ["script-src"]: [
                        "'self'",
                        "https:",
                        "'unsafe-inline'",
                        "'strict-dynamic'",
                        "'nonce-{{nonce}}'",
                    ],
                    ["upgrade-insecure-requests"]: true,
                    ["connect-src"]: process.env.NODE_ENV === "development"
                        ? [
                            "'self'",
                            "https:",
                            "wss:",
                            "ws://localhost:*",
                            "http://localhost:*",
                        ]
                        : [
                            "'self'",
                            "https:",
                            "wss:",
                        ],
                    ["media-src"]: [
                        "'self'",
                        "data:",
                        "blob:",
                    ],
                    ["worker-src"]: ["'self'", "blob:"], // For web workers
                },
                originAgentCluster: "?1",
                referrerPolicy: "strict-origin-when-cross-origin",
                strictTransportSecurity: {
                    maxAge: 31536000, // 1 year
                    includeSubdomains: true,
                    preload: true,
                },
                xContentTypeOptions: "nosniff",
                xDNSPrefetchControl: "off",
                xDownloadOptions: "noopen",
                xFrameOptions: "SAMEORIGIN",
                xPermittedCrossDomainPolicies: "none",
                xXSSProtection: "0",
                permissionsPolicy: {
                    camera: [],
                    ["display-capture"]: [],
                    fullscreen: [],
                    geolocation: [],
                    microphone: [],
                    payment: ["'self'"],
                    usb: [],
                    serial: [],
                    bluetooth: [],
                },
            },

            rateLimiter: process.env.NODE_ENV === "development"
                ? false
                : {
                    tokensPerInterval: 100,
                    interval: 300000, // 5 minutes
                    headers: true,
                    throwError: true,
                    ipHeader: "cf-connecting-ip",
                },

            // Request size limiting for file uploads
            requestSizeLimiter: {
                maxRequestSizeInBytes: 10485760, // 10MB
                maxUploadFileRequestInBytes: 10485760, // 10MB
                throwError: true,
            },

            // XSS protection
            xssValidator: {
                throwError: true,
                methods: [
                    "POST",
                    "PUT",
                    "PATCH",
                ],
            },

            // CORS configuration
            corsHandler: {
                origin: process.env.NODE_ENV === "production"
                    ? ["https://rozet.dev"]
                    : "*",
                methods: [
                    "GET",
                    "HEAD",
                    "PUT",
                    "PATCH",
                    "POST",
                    "DELETE",
                ],
                preflight: { statusCode: 204 },
                credentials: true,
            },

            // HTTP methods restriction
            allowedMethodsRestricter: {
                methods: [
                    "GET",
                    "HEAD",
                    "POST",
                    "PUT",
                    "PATCH",
                    "DELETE",
                ],
                throwError: true,
            },

            // Hide server information
            hidePoweredBy: true,

            // Basic auth (disabled - using nuxt-auth-utils instead)
            basicAuth: false,

            // CSRF protection - enabled with proper token generation
            csrf: {
                enabled: true,
                methodsToProtect: [
                    "POST",
                    "PUT",
                    "PATCH",
                    "DELETE",
                ],
                cookie: {
                    httpOnly: false,
                    secure: process.env.NODE_ENV === "production",
                    sameSite: "lax",
                },
            },

            nonce: true,

            removeLoggers: process.env.NODE_ENV === "production",

            ssg: {
                meta: true,
                hashScripts: true,
                hashStyles: true,
                nitroHeaders: true,
                exportToPresets: true,
            },

            sri: true,
        },

        skewProtection: {
            debug: process.env.NODE_ENV !== "production",
        },
        i18n: {
            baseUrl: "https://rozet.dev",
            defaultLocale: "tr",
            // Turkish at /, English at /en/...
            strategy: "prefix_except_default",
            // No automatic redirect and no language cookie: the switcher links decide
            detectBrowserLanguage: false,
            locales: [
                { code: "tr", language: "tr-TR", name: "Türkçe", file: "tr.json" },
                { code: "en", language: "en-US", name: "English", file: "en.json" },
            ],
        },
        robots: {
            metaTag: true,
            header: true,
            blockNonSeoBots: true,
            blockAiBots: false,
            allow: [
                "/",
                "/generator",
                "/badges",
                "/api",
                "/gizlilik",
                "/en",
                "/en/privacy",
            ],
            disallow: [
                "/api/",
                "/b/",
                "/r/",
            ],
            debug: process.env.NODE_ENV === "development",
        },
        site: {
            url: "https://rozet.dev",
            name: "Rozet",
            indexable: process.env.NODE_ENV === "production",
            debug: process.env.NODE_ENV === "development",
            trailingSlash: true,
        },
    });