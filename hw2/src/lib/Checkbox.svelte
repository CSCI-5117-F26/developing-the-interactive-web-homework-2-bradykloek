<script>
    let { taskId, complete } = $props();
</script>

<form method="POST" action="?/toggleTask">
    <input type="hidden" name="taskId" value={taskId}/>
    <input type="checkbox" checked={complete} onclick={(e)=>e.currentTarget.form?.requestSubmit()}/>
</form>