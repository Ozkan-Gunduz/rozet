/* eslint-disable nuxt/nuxt-config-keys-order */
import fs from "node:fs";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig(
    {
        modules: [
            "@nuxt/eslint",
            "nuxt-security",
            "@nuxtjs/seo",
            "nuxt-skew-protection",
            "@nuxtjs/sitemap",
            "@nuxtjs/robots",
        ],
        ssr: true,
        app: {
            head: {
                title: "For the Badge - Badges for badges sake",
                htmlAttrs: { lang: "en" },
                meta: [],
                link: [],
            },
        },
        prerender: false,
        // prerender: {
        //     crawlLinks: true,
        //     routes: [
        //         "/",
        //         "/sitemap.xml",
        //         "/robots.txt",
        //         "/company/about",
        //         "/company/contact",
        //         "/company/roadmap",
        //         "/legal/cookies",
        //         "/legal/gdpr",
        //         "/legal/privacy",
        //         "/legal/terms",
        //         "/viewer",
        //     ],
        //     ignore: ["/api", "/admin"],
        // },
        devtools: { enabled: true },
        debug: process.env.NODE_ENV === "development",
        css: ["~/assets/css/scroll-improvements.css"],

        // Route-specific security rules and rendering modes
        routeRules: {
            ...(process.env.NODE_ENV === "development" ? { ["/__nuxt_devtools__/**"]: { security: false }, ["/_nuxt/**"]: { security: false } } : {}),

            // === RENDERING MODES ===
            ["/"]: { prerender: false },

            ["/app"]: { ssr: false },
            ["/app/**"]: { ssr: false },

            ["/viewer"]: { ssr: false },

            ["/company/**"]: { prerender: false },
            ["/legal/**"]: { prerender: false },
            ["/images/badges/**"]: {
                redirect: {
                    to: "/badges/**",
                    statusCode: 301,
                },
            },
            ["/api/_auth/**"]: { csurf: false },
            ["/api/badges"]: {
                security: {
                    xssValidator: false,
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
                    ? ["https://forthebadge.com"]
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
            // Skew protection cannot use KV with nuxt hub, as there is no way for it to see the KV namespace AOT. Thats fine, it will still work 100% without it
            // storage: {
            //     driver: "cloudflare-kv-binding",
            //     binding: "KV",
            // },
        },
        robots: {
            metaTag: true,
            header: true,
            blockNonSeoBots: true,
            blockAiBots: false,
            allow: [
                "/",
                "/company/about",
                "/company/contact",
                "/company/roadmap",
                "/legal/cookies",
                "/legal/gdpr",
                "/legal/privacy",
                "/legal/terms",
                "/viewer",
            ],
            disallow: [
                "/api",
            ],
            debug: process.env.NODE_ENV === "development",
        },
        site: {
            url: "https://forthebadge.com",
            name: "For the Badge - Badges for badges sake",
            indexable: process.env.NODE_ENV === "production",
            debug: process.env.NODE_ENV === "development",
            trailingSlash: true,
        },
    });