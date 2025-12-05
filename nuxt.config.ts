// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	modules: ["@nuxt/ui", "@nuxtjs/supabase"],
	css: ["~/assets/main.css"],

	nitro: {
		externals: {
			inline: ["@supabase/supabase-js"],
		},
	},

	supabase: {
		redirect: false,
		redirectOptions: {
			login: "/login",
			callback: "/confirm",
			include: undefined,
			exclude: [],
			saveRedirectToCookie: false,
		},
	},
});
