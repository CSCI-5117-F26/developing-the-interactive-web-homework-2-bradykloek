<!-- <script>
    import { page } from '$app/state';
    import { getTask, toggleTask } from "#lib/database.server.ts";
    const task = getTask(String(page.params.id));
    let taskText = $state(task?.text || "");
    let categoryText = $state(task?.category || "Uncategorized");

    function editTask(e){
        e.preventDefault();
        if (!task) return;
        
        task.text = taskText ? taskText : task.text;
        task.category = categoryText ? categoryText : "Uncategorized";
    }
</script>

<h1>To Do Page!</h1>
<p>{task?.text}</p>

<input type="checkbox" checked={task?.complete} onclick={()=>{if (task) toggleTask(task.id)}}/>
<form onsubmit={editTask}>
    <label>
        Task Name:
        <input type="text" bind:value={taskText}/>
    </label>
    <label>
        Category:
        <input type="text" bind:value={categoryText}/>
    </label>
    <button type="submit">Save</button>
</form> -->
