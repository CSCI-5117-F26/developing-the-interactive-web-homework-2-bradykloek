<script>
    import TaskList from '#lib/TaskList.svelte';
    import { page } from '$app/state';
</script>

<h1>Completed Tasks</h1>

<TaskList tasks={page.data.tasks}/>

<nav>
  <a href="/todos">Incomplete Items</a>
</nav>