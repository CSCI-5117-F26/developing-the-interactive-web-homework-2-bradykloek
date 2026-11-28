<script>
    import TaskList from '#lib/TaskList.svelte';
    import { page } from '$app/state';
    const category = $derived(page.params.category || "Uncategorized");
</script>

<h1>Category: {category}</h1>

<TaskList tasks={page.data.tasks}/>

<nav>
  <a href="/todos">Back to All</a>
  <a href="/done">Completed Items</a>
</nav>