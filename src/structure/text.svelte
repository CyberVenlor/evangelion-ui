<script lang="ts">
    export let text: string = "TEXT";
    export let color: string = "#ff8800"; // 可自定义颜色
    export let size: string = "48px";     // 可自定义字体大小
</script>

<span class="text" style="color: {color}; font-size: {size};">
    {text}
</span>

<style>
    .text{
        display: block;
        color: #ff8800;
        border: transparent;
        background: transparent;
		font-size: 48px;
		font-family: 'FOT-Matisse Pro', sans-serif;
		font-weight: bold;
		text-shadow: 0 0 10px rgba(255, 136, 0, 0.5);
		line-height: 1;
    }
</style>