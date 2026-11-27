<script lang="ts">
    import { getTasks, toggleTask } from '#lib/taskLogic.svelte.ts';
    let {
        showComplete = false,
        category = 'all',
    } = $props();

    let filteredTasks = $derived(
        getTasks().filter((task)=>   
            task.complete === showComplete
            && (category === 'all' || task.category === category)
        ).sort((a,b)=>b.timestamp-a.timestamp)
    );
</script>

<ul>
    {#each filteredTasks as task (task.id)}
    <li>
        <input type="checkbox" checked={task.complete} onclick={()=>toggleTask(task.id)}/>
        <a href="/todo/{task.id}">{task.text}</a>
    </li>
    {/each}
</ul>
