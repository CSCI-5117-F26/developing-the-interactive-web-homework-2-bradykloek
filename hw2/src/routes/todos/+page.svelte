<script lang>
    import { tasks, addTask, toggleTask } from '#lib/testdata.svelte.ts';
    let incompleteTasks = $derived(
        tasks.filter((task)=>!task.complete)
    );

    let taskText = $state("");
</script>

<h1>To Do List</h1>

<form onsubmit={()=>addTask(taskText)}>
    <input type="text" bind:value={taskText} placeholder="Enter your task here" />
    <button type="submit">Add Task</button>
</form>

<ul>
    {#each incompleteTasks as task}
    <li>
        <input type="checkbox" onclick={()=>toggleTask(task.id)}/>
        <a href="/todos/{task.id}">{task.text}</a>
    </li>
    {/each}
</ul>

<nav>
  <a href="/done">Completed Items</a>
</nav>