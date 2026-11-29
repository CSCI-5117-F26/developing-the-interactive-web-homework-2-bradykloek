<script>
    import TaskList from '#lib/TaskList.svelte';
    import { page } from '$app/state';
    const category = $derived(page.params.category);
</script>

<h1>Completed Tasks</h1>
<h2>Category: {category}</h2>

<TaskList tasks={page.data.tasks}/>

<nav>
  <a href="/done">Back to All</a>
  <a href="/todos/{category}">Incomplete</a>
</nav>