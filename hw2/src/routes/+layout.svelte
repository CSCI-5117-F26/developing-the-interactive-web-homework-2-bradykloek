<script lang="ts">
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<a href="/">Home</a>
	<a href="/todos">To Do List</a>
	<a href="/done">Completed</a>
</svelte:head>

{@render children()}
