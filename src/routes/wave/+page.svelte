<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import Global from "../../util/global.svelte";
  export let samples: number[] = [1,0.5,0.75,0.8,0.2,0.3,0.6,-0.3,-0.2,-1,1,1];
  let canvas: HTMLCanvasElement;
  let raf: number;

  function draw() {
    const ctx = canvas.getContext("2d")!;
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "#ff8800"
    ctx.beginPath();
    for (let i = 0; i < samples.length; i++) {
      const x = (i / (samples.length - 1)) * width;
      const y = (1 - (samples[i] + 1) / 2) * height;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(ratio, ratio);
  }

  function loop() {
    draw();
    raf = requestAnimationFrame(loop);
  }

  onMount(() => {
    resize();
    loop();
    return () => {
      if (typeof cancelAnimationFrame !== "undefined") cancelAnimationFrame(raf);
    };
  });
</script>

<canvas bind:this={canvas} width={200} height={200}></canvas>