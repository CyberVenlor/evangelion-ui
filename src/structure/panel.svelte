<script lang="ts">
    export let style: string = "";
</script>

<div class="panel" style="{style}">
    <slot />
</div>

<style>
    .panel {
        display: block;
        width: fit-content;
        height: fit-content;
        position: absolute;
        width: 100%;
        max-width: 300px;
        border: 1px solid #ff8c00;     /* 浅灰边框 */      /* 圆角矩形 */
        padding: 5px 20px;             /* 内边距 */
        box-shadow: 0 4px 14px rgba(0,0,0,0.08); /* 阴影 */
        background: #000;      /* 面板底色 */
        align-items: center;
        display: flex;
    }
</style>