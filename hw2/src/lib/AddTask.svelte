<script>
    import { addTask } from '#lib/taskLogic.svelte.ts';
    let taskText = $state("");
    let categoryText = $state("Uncategorized");

    let { showCategory = false} = $props();

    function submitTask(e) {
        if (!taskText) {
            alert("You must input a task name");
            return;
        }
        alert(categoryText)
        e.preventDefault();
        addTask(taskText, showCategory ? categoryText : "Uncategorized");
        taskText = "";
        categoryText = "Uncategorized";
    }
</script>

<form onsubmit={submitTask}>
    <label>
        Task Name:
        <input type="text" bind:value={taskText} placeholder="Enter your task here" />
    </label>
    {#if showCategory}
    <label>
        Category:
        <input type="text" bind:value={categoryText}/>
    </label>
    {/if}
    <button type="submit">Add Task</button>
</form>