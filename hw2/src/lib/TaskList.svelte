<script lang="ts">
    import Checkbox from "./Checkbox.svelte";
    let {
        tasks = []
    } = $props();
</script>

<div class="taskList">
    <ul>
        {#each tasks as task (task.id)}
        <li class="task">
            <Checkbox taskId={task.id} complete={task.complete}></Checkbox>
            <a href="/todo/{task.id}">{task.text}</a>
        </li>
        {/each}
    </ul>
</div>

<style>
	.taskList ul {
        margin-top: 16px;
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.task {
		display: flex;
		align-items: center;
		gap: 10px;
		background: #ffffff;
		border-radius: 8px;
		padding: 10px 14px;
	}

    .task a {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-decoration: none;
        color: inherit;
    }
</style>