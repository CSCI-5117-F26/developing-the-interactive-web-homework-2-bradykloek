<script>
    import { enhance } from "$app/forms";
    let { taskId, complete } = $props();
</script>

<form method="POST" action="?/toggleTask" use:enhance>
    <input type="hidden" name="taskId" value={taskId}/>
    <input type="checkbox" checked={complete} onchange={(e)=>e.currentTarget.form?.requestSubmit()}/>
</form>