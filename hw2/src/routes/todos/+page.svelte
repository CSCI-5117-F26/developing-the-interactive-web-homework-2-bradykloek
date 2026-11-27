<script>
    // test data before I figure out Mongo stuff :)
    let tasks = $state([
        {
            id: 1,
            text: "This is my first task name",
            complete: false
        },
        {
            id: 2,
            text: "This is my second task name",
            complete: true
        },
        {
            id: 3,
            text: "This is my third task name",
            complete: false
        }
    ]);

    let incompleteTasks = $derived(
        tasks.filter((task)=>!task.complete)
    );

    let taskText = $state("");

    function addTask() {
        tasks.push({
            id: Date.now(),
            text: taskText,
            complete: false
        });
    }

    function completeTask(taskId) {
        const task = tasks.find((task)=>(task.id === taskId))
        if (task) task.complete = true;
    }
</script>

<h1>To Do List</h1>

<form onsubmit={addTask}>
    <input type="text" bind:value={taskText} placeholder="Enter your task here" />
    <button type="submit">Add Task</button>
</form>

<ul>
    {#each incompleteTasks as task}
    <li>
        <input type="checkbox" onclick={()=>completeTask(task.id)}/>
        <a href="/todos/{task.id}">{task.text}!</a>
    </li>
    {/each}
</ul>

<nav>
  <a href="/done">Completed Items</a>
</nav>