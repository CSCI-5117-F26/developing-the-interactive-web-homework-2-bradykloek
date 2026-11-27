<script>
    import { page } from '$app/state';
    import { getTask } from '#lib/testdata.svelte.ts';
    const task = getTask(Number(page.params.id));
    let taskText = $state(task?.text ?? "");
    let categoryText = $state(task?.category ?? "none");

    function updateTask(e){
        e.preventDefault();
        if (!task) return;
        
        task.text = taskText ? taskText : task.text;
        task.category = categoryText ? categoryText : "none";
    
    }
</script>

<h1>To Do Page!</h1>
<p>{task?.text}</p>
<form onsubmit={updateTask}>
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
