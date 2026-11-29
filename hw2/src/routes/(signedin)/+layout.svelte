<script lang="ts">
	import type { LayoutProps } from './$types';
    import { authClient } from "../lib/auth.client";
    import { goto } from '$app/navigation';
	let { children }: LayoutProps = $props();
	const session = authClient.useSession();
</script>

<div class="app">
	<div class="sidebar">
		<nav>
			<h3>DoTo</h3>
			<a href="/todos">Todos</a>
			<a href="/done">Done</a>
			{#if $session.data}
			<div>
				<button class="signout"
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
	</div>
</div>

{@render children()}
