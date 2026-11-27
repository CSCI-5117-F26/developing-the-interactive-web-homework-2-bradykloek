<script>
    import { page } from '$app/state';
    import { getTask } from '#lib/testdata.svelte.ts';
    const task = getTask(Number(page.params.id));
</script>

<h1>To Do Page!</h1>
<p>{task?.text}</p>