<script>
    import { page } from '$app/state';
    const category = $derived(page.params.category ?? "Uncategorized");
</script>

<h1>Category: {category}</h1>