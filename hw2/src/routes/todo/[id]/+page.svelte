<script>
    import { enhance } from '$app/forms';
    import Checkbox from "#lib/Checkbox.svelte";
    let { data } = $props();
    const task = data.task;
    let taskText = $state(task?.text || "");
    let categoryText = $state(task?.category || "Uncategorized");
</script>

<h1>{taskText}</h1>

<form method="POST" action="?/deleteTask">
    <input type="hidden" name="taskId" value={task.id}>
    <input type="submit" value="Delete">
</form>

<Checkbox taskId={task.id} complete={task.complete}></Checkbox>
<form method="POST" action="?/editTask" 
use:enhance={() => {
    return async ({ update }) => {
            await update({ reset: false });
        };
}}>
    <input type="hidden" name="taskId" value={task.id}/>
    <label>
        Task Name:
        <input type="text" name="text" bind:value={taskText}/>
    </label>
    <label>
        Category:
        <input type="text" name="category" bind:value={categoryText}/>
    </label>
    <button type="submit">Save</button>
</form>
