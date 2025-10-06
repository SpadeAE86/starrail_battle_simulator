<template>
  <el-dialog
    v-model="visible"
    width="30%"
    title="选择角色"
  >
    
    <!-- 内容 -->
    <div v-for="item in options" :key="item" @click="handle_click(item)">
        <div class="icon-background">
            <img :src="`/src/assets/img/icon/${item}头像.png`"></img>
        </div>

        {{ item }}
    </div>

  </el-dialog>
</template>

<script setup>
import { ref } from 'vue'
import "../css/main.css"
const emit = defineEmits(['addSelected'])
function handle_click(item){
    console.log("selected", item)
    selected.value = item
    visible.value = false
    console.log("visible", visible.value)
    emit("addSelected")
}

const  options = ["遐蝶", "风堇", "缇宝", "长月夜"]
let visible = defineModel("visible")
let selected = defineModel("selected")
</script>