<script>
    import { goto } from "$app/navigation";
    import { resolve } from "$app/paths";
    import { authClient } from "../lib/auth.client";
    const session = authClient.useSession();
    if ($session.data) {
        // not for logged in people!
        goto(resolve("/todos"))
    }
</script>

<h1>DoTo!</h1>
<div>
    <button
        onclick={async () => {
        await authClient.signIn.social({
            provider: "github",
            callbackURL: "/todos"
        });
        }}
    >
        Continue with GitHub
    </button>
</div>