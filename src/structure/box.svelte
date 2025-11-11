<script lang="ts">
	import { Color } from "three";
	//export let text: string;
	export let top = 0;
	export let left = 0;
	export let color = "#ff8800";
</script>

<div 
    class="box"
    style="top:{top}px; left:{left}px; border-color:{color};">
    <slot></slot>
</div>

<style>
    .box {
        position: absolute;
        display: block;
		height: fit-content;
        width: fit-content;
        border: 2px solid;
        background: transparent;
		padding: 1px 1px;
		border-radius: 12px;
    }
	.boxed_text {
		color: var(--color);
		border: transparent;
        background: transparent;
		font-size: 48px;
		font-family: 'FOT-Matisse Pro', sans-serif;
		font-weight: bold;
		text-shadow: 0 0 10px rgba(255, 136, 0, 0.5);
		line-height: 1;
        /* animation: blink 0.1s step-start infinite; */
	}
    @keyframes blink {
        50% { opacity: 0; }
    }
</style>