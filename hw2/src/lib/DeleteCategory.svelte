<script>
    import { enhance } from "$app/forms";
    let { category } = $props();
</script>

{#if category != "Uncategorized"}
<form method="POST" action="?/deleteCategory">
    <input type="hidden" name="category" value={category}>
    <input type="submit" value="Delete Category" class="delete-button">
</form>
{/if}