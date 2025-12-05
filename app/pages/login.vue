<template>
	<div class="">
		<div>Login route</div>
		<UInput v-model="email" placeholder="Email" /><br />
		<UButton label="Send me the code" @click="signIn" />
		<USeparator class="my-6" />
		<UPinInput v-model="code" :length="6" /><br />
		<UButton label="Log-in with code" @click="checkCode" />
	</div>
	<div v-if="user">
		<pre>{{ user }}</pre>
		<UButton label="Sign out" @click="signOut" />
	</div>
</template>
<script setup lang="ts">
const email = ref("");
const code = ref([]);

const supabase = useSupabaseClient();
const user = useSupabaseUser();

// const user = ref({ name: "peter", email: "peter@sem.com" });

async function signIn() {
	if (!email.value) return;
	const { data, error } = await supabase.auth.signInWithOtp({
		email: email.value,
	});
	console.error(error);
}

async function checkCode() {
	if (!code.value || !email.value) return;
	const { data, error } = await supabase.auth.verifyOtp({
		email: email.value,
		token: code.value.join(""),
		type: "email",
	});
	console.error(error);
}

async function signOut() {
	const { error } = await supabase.auth.signOut();
	console.error(error);
}
</script>
