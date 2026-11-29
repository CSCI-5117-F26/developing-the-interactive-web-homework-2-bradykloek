<script lang="ts">
	import type { LayoutProps } from './$types';
    import { authClient } from "../lib/auth.client";
    import { goto } from '$app/navigation';
	let { children }: LayoutProps = $props();
	const session = authClient.useSession();
</script>

<div class="app">
	{#if $session.data}
	<div class="sidebar">
		<nav>
			<h3>DoTo</h3>
			<a href="(signedin)/todos">Todos</a>
			<a href="(signedin)/done">Done</a>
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
		</nav>
	</div>
	{/if}
</div>

{@render children()}
