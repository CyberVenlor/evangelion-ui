<script lang="ts">
    import { goto } from '$app/navigation';
    import Hex from '../routes/login/hex.svelte';

    let passwordInput: HTMLInputElement;
    let username: string;
    let password: string;

    async function UserConfirmed(e: KeyboardEvent) {
        if (e.key === "Enter") {
            passwordInput.focus();
        }
    }
    async function PasswordConfirmed(e: KeyboardEvent) {
        if (e.key === "Enter") {
            let respond = await Login(username, password);
            if (respond["pass"]) {
                goto("/test")
            }
        }
    }

    async function Login(username: string, password: string) {
        
        let respond = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            credentials: 'include',
            body: JSON.stringify({ username, password})
        })
        let json = await respond.json()
        return json
    }
</script>

<div class="inputs">
    <input type="text" class="input" placeholder="USERNAME" bind:value={username} on:keydown={UserConfirmed} />
    <input type="password" class="input" placeholder="PASSWORD" bind:value={password} on:keydown={PasswordConfirmed} bind:this={passwordInput} />
</div>

<style>
    .inputs {
        display: flex;
        flex-direction: column;
        align-items: center; 
        gap: 5px;
        font-family: 'FOT-Matisse Pro', sans-serif;
    }
    .input {
        caret-color: orange;
        color: #ffffff;
        background-color: #00000000;
        border: 1px solid #00000000;    /* 边框颜色 */
        border-radius: 6px;           /* 圆角 */
        outline: none;
        font-weight: 700;
        
    }
</style>