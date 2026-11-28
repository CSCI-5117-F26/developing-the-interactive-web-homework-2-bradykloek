<script>
    import { enhance } from '$app/forms';
    import Checkbox from "#lib/Checkbox.svelte";
    let { data } = $props();
    const task = data.task;
    let taskText = $state(task?.text || "");
    let categoryText = $state(task?.category || "Uncategorized");

    $effect(() => {
		taskText = data.task?.text ?? "";
		categoryText = data.task?.category ?? "Uncategorized";
	});
</script>

<h1>To Do Page!</h1>
<p>{taskText}</p>

<Checkbox taskId={task.id} complete={task.complete}></Checkbox>
<form method="POST" action="?/editTask" use:enhance>
    <label>
        Task Name:
        <input type="text" bind:value={taskText}/>
    </label>
    <label>
        Category:
        <input type="text" bind:value={categoryText}/>
    </label>
    <button type="submit">Save</button>
</form>
