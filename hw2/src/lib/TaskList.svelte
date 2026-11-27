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
        )
    );
</script>

<ul>
    {#each filteredTasks as task}
    <li>
        <input type="checkbox" onclick={()=>toggleTask(task.id)}/>
        <a href="/todo/{task.id}">{task.text}</a>
    </li>
    {/each}
</ul>
