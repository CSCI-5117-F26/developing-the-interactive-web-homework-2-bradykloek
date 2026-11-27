<script lang="ts">
    let {
        tasks = [],
        showComplete = false,
        category = 'all',
    } = $props();

    let filteredTasks = $derived(
        tasks.filter((task)=>   
            task.complete === showComplete
            && (category === 'all' || task.category === category)
        )
    );

    function toggleTask(taskId: number) {
        const task = tasks.find((task)=>(task.id === taskId))
        if (task) task.complete = !task.complete;
    }

    let taskText = $state("");
</script>

<ul>
    {#each filteredTasks as task}
    <li>
        <input type="checkbox" onclick={()=>toggleTask(task.id)}/>
        <a href="/todos/t_{task.id}">{task.text}</a>
    </li>
    {/each}
</ul>
