<script>
    import TaskList from '#lib/TaskList.svelte';
</script>

<h1>Completed Tasks</h1>

<TaskList showComplete={true}/>

<nav>
  <a href="/todos">Incomplete Items</a>
</nav>