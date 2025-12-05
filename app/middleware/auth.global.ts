export default defineNuxtRouteMiddleware((to, from) => {
	const user = useSupabaseUser();

	if (to.path !== "/login") {
		if (!user.value) {
			return navigateTo("/login");
		}
	}
});
