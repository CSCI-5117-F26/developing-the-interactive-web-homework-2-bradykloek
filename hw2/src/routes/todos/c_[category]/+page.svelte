<script lang>
    import TaskList from '#lib/TaskList.svelte';
    import { page } from '$app/state';
    import { tasks, addTask, toggleTask } from '#lib/testdata.svelte.ts';
    const category = page.params.id;

    let taskText = $state("");

</script>

<h1>Category: {category}</h1>

<form onsubmit={()=>addTask(taskText, category)}>
    <input type="text" bind:value={taskText} placeholder="Enter your task here" />
</form>
<form onsubmit={()=>addTask(taskText, category)}>
    <input type="text" bind:value={taskText} placeholder="Enter your task here" />
</form>

<TaskList showComplete={false} category={category} tasks={tasks}/>


<nav>
  <a href="/done">Completed Items</a>
</nav>