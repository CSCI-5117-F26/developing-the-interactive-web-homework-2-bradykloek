<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<a href="/">Home</a>
	<a href="/todos">To Do List</a>
	<a href="/done">Completed</a>
</svelte:head>

{@render children()}
