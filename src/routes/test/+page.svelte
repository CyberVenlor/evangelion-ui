
<script lang="ts">
	import * as THREE from 'three';
	import * as SC from 'svelte-cubed';
    import { OBJLoader } from 'three/examples/jsm/Addons.js';
    import { onMount } from 'svelte';
    import BoxedText from '../../structure/box.svelte';
    import { Color } from 'three';
    const modelURL = "/models/Eva01.obj"

    let shape: THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap> | undefined = undefined;
    let spin = 0;
    SC.onFrame(() => {
		spin += 0.01;
	});
    function Load() {
        new OBJLoader().loadAsync(modelURL).then( model => {
            let m = model.children[0] as THREE.Mesh;
            shape = m.geometry
        })
    }
</script>

<img src="/images/wille_logo.png" alt="WILLE" class="pic" />

<SC.Canvas alpha={true} antialias={true} >
	<SC.Mesh
		geometry={shape}
		material={new THREE.MeshBasicMaterial({
            color: new THREE.Color(47/255, 255/255, 15/255),
            wireframe: true
        })}
        rotation={[0, spin, 0]}
	/>
    <SC.AmbientLight />
	<SC.PerspectiveCamera position={[1, 1, 3]} />
</SC.Canvas>

<button class="title" style="top:20px; left:50px;" on:click={() => shape = new THREE.ConeGeometry()} >Cone</button>

<button class="title" style="top:120px; left:50px;" on:click={() => shape = new THREE.BoxGeometry()} >Cube</button>

<button class="title" style="top:220px; left:50px;" on:click={() => Load()} >Tube</button>

<!-- <BoxedText top={100} left={300} text=ANALYZING color={new Color("yellow")}/>
<BoxedText top={200} left={300} text=ERROR color={new Color("red")} /> -->

<style>
    :global(html, body) {
        overflow: hidden;
        touch-action: none;
		background-color: #000;
		margin: 0;
		padding: 0;
		color: rgb(255, 255, 255); /* 让文字可见 */
	}
	.title {
		position: absolute; /* 定位可选：absolute、relative、fixed */
		color: #ff8800;     /* 字体颜色 */
		font-size: 48px;    /* 字体大小 */
		font-family: 'FOT-Matisse Pro', sans-serif; /* 字体 */
		font-weight: bold;  /* 加粗 */
		text-shadow: 0 0 10px rgba(255, 136, 0, 0.5); /* 光晕效果可选 */

        display: inline-block;      /* 让边框贴合文字 */
        padding: 1px 1px;          /* 内边距 */
        border: 2px solid #ff8800;  /* 线框颜色与粗细 */
        border-radius: 12px;        /* 圆角 */
        line-height: 1;             /* 紧凑 */
        color: #ff8800;             /* 文本颜色可与边框一致 */
        background: transparent;  
	}
    .pic {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 200px;
        border-radius: 8px;
        filter: brightness(25%);
    }
</style>