<script lang="ts">
    import TaskList from "#lib/TaskList.svelte";
    import AddTask from "#lib/AddTask.svelte";
    import { page } from '$app/state';
    let categories = $derived(page.data.categories);    
</script>

<h1>To Do List</h1>

<AddTask showCategory={true}/>

<TaskList tasks={page.data.tasks}/>

<h2>Categories</h2>
<ul>
    {#each categories as category}
    <li>
        <a href="/todos/{category}">{category}</a>
    </li>
    {/each}
</ul>

<nav>
  <a href="/done">Completed Items</a>
</nav>