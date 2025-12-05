import {
	serverSupabaseServiceRole,
	serverSupabaseUser,
} from "#supabase/server";

export default defineEventHandler(async (event) => {
	const supa = serverSupabaseServiceRole(event);
	const user = await serverSupabaseUser(event);

	const { data, error } = await supa.from("documents").select("title,type");

	return {
		ok: true,
		user,
		data,
	};
});
