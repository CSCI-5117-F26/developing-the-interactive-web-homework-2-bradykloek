<script lang="ts">
    import Checkbox from "./Checkbox.svelte";
    let {
        tasks = []
    } = $props();
</script>

<ul>
    {#each tasks as task (task.id)}
    <li>
        <Checkbox taskId={task.id} complete={task.complete}></Checkbox>
        <a href="/todo/{task.id}">{task.text}</a>
    </li>
    {/each}
</ul>
