<script lang>
    import TaskList from '#lib/TaskList.svelte';
    import { tasks, addTask, toggleTask, getCategories } from '#lib/testdata.svelte.ts';

    let categories = $derived(getCategories(tasks));

    let taskText = $state("");
    
</script>

<h1>To Do List</h1>

<form onsubmit={()=>addTask(taskText)}>
    <input type="text" bind:value={taskText} placeholder="Enter your task here" />
    <button type="submit">Add Task</button>
</form>

<TaskList showComplete={false} tasks={tasks}/>

<h2>Categories</h2>
<ul>
    {#each categories as category}
    <li>
        <a href="/todos/c_{category}">{category}</a>
    </li>
    {/each}
</ul>

<nav>
  <a href="/done">Completed Items</a>
</nav>