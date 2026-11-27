<script>
    import TaskList from '#lib/TaskList.svelte';
    import AddTask from '#lib/AddTask.svelte';

    import { getCategories } from '#lib/taskLogic.svelte.ts';

    let categories = $derived(getCategories());    
</script>

<h1>To Do List</h1>

<AddTask showCategory={true}/>

<TaskList showComplete={false}/>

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