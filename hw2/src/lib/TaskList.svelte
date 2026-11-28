<script lang="ts">
    // import { getTasks, toggleTask } from "#lib/database.server.ts";
    let {
        tasks = []
    } = $props();

    // let filteredTasks = $derived(
    //     getTasks(showComplete, category)
    // );
</script>

<ul>
    {#each tasks as task (task.id)}
    <li>
        <form method="POST" action="?/toggleTask">
            <input type="hidden" name="id" value={task.id}/>
            <input type="checkbox" checked={task.complete} onclick={(e)=>e.currentTarget.form?.requestSubmit()}/>
        </form>
        <a href="/todo/{task.id}">{task.text}</a>
    </li>
    {/each}
</ul>
