<script>
    import TaskList from '#lib/TaskList.svelte';
    import { tasks, toggleTask } from '#lib/testdata.svelte.ts';
</script>

<h1>Completed Tasks</h1>

<TaskList showComplete={true} tasks={tasks}/>

<nav>
  <a href="/todos">Incomplete Items</a>
</nav>