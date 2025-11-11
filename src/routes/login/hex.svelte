<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
  
    let canvas: HTMLCanvasElement;
  
    let R = 20;
    let GAP = 2;
    let lineWidth = 1;
    let color = '#0d2926';
  
    function redraw() {
        const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
        const cssW = window.innerWidth, cssH = window.innerHeight;
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);

        const ctx = canvas.getContext('2d'); if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cssW, cssH);
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;

        drawHoneycombFlat(ctx, cssW, cssH, R, GAP);
    }

    // 横着(Flat-topped)六边形：角度 0° 起，每 60° 一个顶点
    function drawHexFlat(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
        const a = i * (Math.PI / 3);        // 0°,60°,120°...
        const x = cx + r * Math.cos(a);
        const y = cy + r * Math.sin(a);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
    }

    // 平铺：列偏移（odd-q），列步长 1.5R + GAP，行步长 sqrt(3)R + GAP
    function drawHoneycombFlat(
        ctx: CanvasRenderingContext2D,
        width: number,
        height: number,
        r: number,
        gap: number
    ) {
        const stepX = 1.5 * r + gap;           // 相邻列中心间距
        const stepY = Math.sqrt(3) * r + gap;  // 相邻行中心间距

        // 负一圈开始，保证边缘完整
        for (let col = -1; col * stepX < width + stepX; col++) {
        const offsetY = (col & 1) ? stepY / 2 : 0;  // 奇数列下移半格
        for (let row = -1; row * stepY < height + stepY; row++) {
            const cx = col * stepX + r;              // 中心 x
            const cy = row * stepY + offsetY + r;    // 中心 y
            drawHexFlat(ctx, cx, cy, r);
        }
        }
    }

  
    onMount(() => {
        redraw();
        const resize = () => redraw();
        window.addEventListener('resize', resize);
        onDestroy(() => window.removeEventListener('resize', resize));
    });
</script>
  
    <canvas bind:this={canvas} class="canvas"></canvas>

<style>
    .canvas {
        position: absolute;
        inset: 0;
        width: 100vw;
        height: 100vh;
        display: block;
        background: #000;
        z-index: -5;
    }
</style>