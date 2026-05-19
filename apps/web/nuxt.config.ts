// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		"@nuxt/eslint",
		"@nuxt/ui",
	],

	devtools: {
		enabled: true,
	},

	css: ["~/assets/css/main.css"],

	routeRules: {
		"/": { prerender: true },
	},

	compatibilityDate: "2025-01-15",

	// proxy local API calls to the NestJS server during development
	nitro: {
		devProxy: {
			"/api": {
				target: `${process.env.NUXT_API_URL || "http://localhost:3001"}`,
				changeOrigin: true,
			},
		},
	},

	eslint: {
		config: {
			stylistic: {
				braceStyle: "1tbs",
				semi: true,
				quotes: "double",
				commaDangle: "always-multiline",
				indent: "tab",
			},
		},
	},
});
