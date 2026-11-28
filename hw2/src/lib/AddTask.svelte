    <script>
        import { enhance } from '$app/forms';

        let taskText = $state("");
        let categoryText = $state("Uncategorized");

        let { showCategory = false} = $props();

        // function submitTask(e) {
        //     if (!taskText) {
        //         alert("You must input a task name");
        //         return;
        //     }
        //     e.preventDefault();
        //     addTask(taskText, showCategory ? categoryText : "Uncategorized");
        //     taskText = "";
        //     categoryText = "Uncategorized";
        // }
    </script>
<!-- use:enhance triggers AFTER the server handles the action so it clears the inputs correctly -->
    <form method="POST" action="?/addTask" 
        use:enhance={()=>{return async ({result, update}) =>{
                        if(result.type === 'success'){
                            taskText="";
                            categoryText="Uncategorized"
                        }
                        await update();
                    }}}>
        <label>
            Task Name:
            <input type="text" name="task" bind:value={taskText} placeholder="Enter your task here" />
        </label>
        {#if showCategory}
        <label>
            Category:
            <input type="text" name="category" bind:value={categoryText}/>
        </label>
        {:else}
            <input type="hidden" name="category" value="Uncategorized"/>
        {/if}
        <button type="submit">Add Task</button>
    </form>