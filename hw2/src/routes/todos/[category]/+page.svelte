<script>
    import TaskList from '#lib/TaskList.svelte';
    import AddTask from '#lib/AddTask.svelte';
    import { page } from '$app/state';
    const category = $derived(page.params.category ?? "Uncategorized");
</script>

<h1>Category: {category}</h1>

<AddTask showCategory={false}/>

<TaskList showComplete={false} category={category}/>


<nav>
  <a href="/todos">Back to All</a>
  <a href="/done">Completed Items</a>
</nav>