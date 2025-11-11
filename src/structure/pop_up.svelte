<script lang="ts">
    import { string } from "three/tsl";
    import Box from "./box.svelte";
    import Text from "./text.svelte";
    export let color: string = "#ff8800";
    export function Pop() {
        return "wow"
    }
</script>

<Box left={50} top={100} color={color}>
    <slot></slot>
</Box>
