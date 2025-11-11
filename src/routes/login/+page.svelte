<script lang="ts">
    import Hex from './hex.svelte';
    import Authorization from '../../components/authorization.svelte';
    import NervIcon from '../../components/nerv_icon.svelte';
    import Global from '../../util/global.svelte';
    import PopUp from '../../structure/pop_up.svelte';
    import Box from '../../structure/box.svelte';
    import Text from '../../structure/text.svelte';
    import Panel from '../../structure/panel.svelte';
</script>

<Hex />
  
<Panel 
    style="top: 50%; left: 50%;
        transform: translate(-50%, -50%);">
    <NervIcon />
    <div class="content">
        <h3 class="text">Central Dogma</h3>
        <h4 class="text">Login</h4>
        <Authorization />
    </div>
</Panel>

<Panel>
    <Text text="Asdasd" />
    <Text text="Asdasd" />
    <Box>
        <Text text="Asdasd" />
    </Box>
</Panel>


<PopUp color="yellow">
    <Text text="ANALYZING" color="yellow" />
    <Text text="ANALYZING" color="yellow" />
</PopUp>

<PopUp color="red">
    <Text text="ERROR" color="red" />
    <Text text="ERROR" color="red" />
    <Text text="ERROR" color="red" />
    <Text text="ERROR" color="red" />
    <Text text="ERROR" color="red" />
    <Text text="ERROR" color="red" />
</PopUp>



  <style>
    .panel {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);

        width: 100%;
        max-width: 300px;
        border: 1px solid #ff8c00;     /* 浅灰边框 */      /* 圆角矩形 */
        padding: 5px 20px;             /* 内边距 */
        box-shadow: 0 4px 14px rgba(0,0,0,0.08); /* 阴影 */
        background: #000;      /* 面板底色 */
        align-items: center;
        display: flex;
    }
    .content {
        padding-left: 15px;
        line-height: 1.6;
        color: #374151;                 /* 文本颜色 */
        white-space: pre-wrap;          /* 支持多行文本和换行 */
    }
    
    .text {
        margin: 0; 
        line-height: 0;
        color: #ff8c00;
        font-family: 'FOT-Matisse Pro', sans-serif;
    }
    
  </style>