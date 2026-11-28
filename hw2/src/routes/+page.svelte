<script>
    import { authClient } from "../lib/auth.client";
    const session = authClient.useSession();
    if ($session.data) {
    // not for logged in people!
    goto(resolve("/account"))
    }
</script>

<h1>DoTo!</h1>
<!-- TODO: AUTH -->
<button
  onclick={async () => {
    await authClient.signOut();
  }}
 >
  Sign Out
</button>

<button
onclick={async () => {
  await authClient.signUp.email({name, email, password:pass, rememberMe: remember_me} )
}}
>
  Log in
</button>