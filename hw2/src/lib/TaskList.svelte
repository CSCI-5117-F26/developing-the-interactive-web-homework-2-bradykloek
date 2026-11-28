<script lang="ts">
    // import { getTasks, toggleTask } from "#lib/database.server.ts";
    import Checkbox from "./Checkbox.svelte";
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
        <Checkbox taskId={task.id} complete={task.complete}></Checkbox>
        <a href="/todo/{task.id}">{task.text}</a>
    </li>
    {/each}
</ul>
