<script>
        import { tasks, addTask, toggleTask } from '#lib/testdata.svelte.ts';
    let completeTasks = $derived(
        tasks.filter((task)=>task.complete)
    );
</script>

<h1>Completed Tasks</h1>


<ul>
    {#each completeTasks as task}
    <li>
        <input type="checkbox" onclick={()=>toggleTask(task.id)}/>
        <a href="/todos/{task.id}">{task.text}</a>
    </li>
    {/each}
</ul>

<nav>
  <a href="/todos">Incomplete Items</a>
</nav>