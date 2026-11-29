<script lang="ts">
	import "../../static/styles.css";

	import type { LayoutProps } from './$types';
    import { authClient } from '#lib/auth.client.ts';
    import { goto } from '$app/navigation';
	let { children }: LayoutProps = $props();
	const session = authClient.useSession();
</script>

<div class="app">
	{#if $session.data}
	<div class="sidebar">
		<nav>
			<h3>DoTo</h3>
			<a href="/todos">Todos</a>
			<a href="/done">Done</a>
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
	<div class="content">
		{@render children()}
	</div>
</div>

<style>
	:global(body) {
		margin: 0;
		font-family: system-ui, sans-serif;
		background: #eaeaea;
		color: #2c2c2c;
	}

	.app {
		display: flex;
		min-height: 100vh;
	}

	.sidebar {
		width: 220px;
		flex-shrink: 0;
		background: #ffffff;
		padding: 16px;
	}

	.sidebar nav {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.sidebar a {
		text-decoration: none;
		color: #2c2c2c;
		padding: 8px 10px;
		border-radius: 6px;
	}

	.sidebar a:hover {
		background: rgb(255, 231, 254);
	}

	.signout {
		margin-top: 16px;
		padding: 8px 10px;
		border: 1px solid #d1d5db;
		border-radius: 6px;
		background: #ffffff;
		cursor: pointer;
	}

	.content {
		padding: 30px 30px;
		min-width: 0;
	}
</style>

