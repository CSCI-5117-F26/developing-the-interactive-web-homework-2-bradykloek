<script>
    import { enhance } from '$app/forms';
    import Checkbox from "#lib/Checkbox.svelte";
    let { data } = $props();
    const task = $derived(data.task);
    let taskText = $state(task?.text || "");
    let categoryText = $state(task?.category || "Uncategorized");
</script>

<div class="task-header">
    <Checkbox taskId={task.id} complete={task.complete}></Checkbox>
    <h1>{taskText}</h1>
</div>

<form method="POST" action="?/deleteTask">
    <input type="hidden" name="taskId" value={task.id}>
    <input type="submit" value="Delete" class="delete-button">
</form>

<form method="POST" action="?/editTask" class="taskInput"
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


<style>
    .task-header h1 {
        flex: 1;
        min-width: 0;
        white-space: normal;
        overflow-wrap: break-word;
    }

    .task-header :global(input[type="checkbox"]) {
        width: 20px;
	    height: 20px;
    }
</style>