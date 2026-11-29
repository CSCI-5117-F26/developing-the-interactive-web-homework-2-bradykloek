<script lang="ts">
	import type { LayoutProps } from './$types';
    import { authClient } from "../lib/auth.client";
    import { goto } from '$app/navigation';
	let { children }: LayoutProps = $props();
	const session = authClient.useSession();
</script>

<nav>
	<a href="/">Home</a>
	<a href="/todos">To Do List</a>
	<a href="/done">Completed</a>
	{#if $session.data}
	<div>
		<!-- <p>
		{$session.data.user.name}
		</p> -->
		<button
		onclick={async () => {
			await authClient.signOut();
			goto("/");
		}}
		>
		Sign Out
		</button>
	</div>
	{/if}
</nav>

{@render children()}
