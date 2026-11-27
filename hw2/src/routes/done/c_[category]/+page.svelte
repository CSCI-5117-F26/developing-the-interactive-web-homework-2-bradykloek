<script lang>
    import TaskList from '#lib/TaskList.svelte';
    import { page } from '$app/state';
    import { tasks, addTask, toggleTask } from '#lib/testdata.svelte.ts';
    const category = page.params.id;

    let taskText = $state("");

</script>

<h1>Category: {category}</h1>

<TaskList showComplete={true} category={category} tasks={tasks}/>

<nav>
  <a href="/done">Completed Items</a>
</nav>