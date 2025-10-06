<script setup>
// import { ref, onMounted, onBeforeUnmount } from 'vue'
import CharacterSelection from "/src/components/CharacterSelection.vue"
import "../css/main.css"
const info = ref()
let animation_loop_id
let visible = ref(false)
let selected = ref("")

onMounted(()=>{
  info.value = window.versions.chrome()
  animation_loop_id = requestAnimationFrame(step)
})

onBeforeUnmount(()=>{
  cancelAnimationFrame(animation_loop_id)
})

let progress = ref(0)

let activeName = ref("second")

function handleClick(tab, event) {
        console.log(tab.props.label);
    }

const format = (percentage) => {
      const p = Math.floor(percentage)
      return percentage === 100 ? '满' : `${p}%`;
    }

let activeTabName = ref(2)

let editableTabs = reactive([
  {
    title: "遐蝶",
    name: 1,
    content: "死龙",
    speed: 124,
  },
  {
    title: "风堇",
    name: 2,
    content: "小伊卡",
    speed: 212
  }
])
const themeMap = {
  "遐蝶": "#aa22aa",
  "风堇": "#ff00aa",
  "缇宝": "#ff0000",
  "长月夜": "#ee0088"
}
let lastActiveName = ref(0)
watch(activeTabName, (newValue,  oldValue )=>{
  lastActiveName.value = oldValue 
  console.log("activeTabName changed from", oldValue, "to", newValue)
})
function removeTab(name){
  console.log(name)
  const targetName = editableTabs.findIndex((tab)=>{
    return tab.name === name
  })
  editableTabs.splice(targetName, 1)
  const nextTab = editableTabs[targetName] || editableTabs[targetName - 1]
  activeTabName.value = nextTab ? nextTab.name : null
}

function addTab(){
  console.log("confirm on", selected.value)
  let suffix = editableTabs.length+1
  const used = editableTabs.map(tab=>tab.name)
  for (let i = 1; i < 5; i++)
  {
    if (!used.includes(i))
    {
      suffix = i
      break
    }
  }

  console.log(suffix, "added", visible.value)
  editableTabs.push({
    title: selected.value,
    name: suffix,
    content: selected.value,
    speed: 100,
  })
  activeTabName.value = suffix
}

function showDialogue(tab, event){
  console.log(tab.props.label, "clicked", selected.value)
  if (tab.props.label === "+")
  { 


  }
}
function prevent(newName, oldName) {
  console.log("prevented", newName, oldName)
  if (newName === "-1") {
    console.log("prevented", newName, oldName)
    visible.value = true
    return false  // 阻止切换！
  }
  return true
}
let t = 10
function step(){
  progress.value = Math.min(progress.value + 0.05, 100)

  if (progress.value > t)
  {
    t = t + 10
    console.log(t, editableTabs)
  }
  requestAnimationFrame(step)
}
defineProps({
  msg: String,
})
const count = ref(0)
const inc = () => {
  count.value++
  window.tool.sendValue(count.value)
}

</script>

<template>
  <h1>{{ msg }}</h1>
  CHROME VERSION: {{info}}
  <el-tabs 
    v-model="activeTabName" 
    type="card"
    :before-leave="prevent" 
    closable
    @tab-remove="removeTab"
    @tab-click = "showDialogue" 
    >
    <el-tab-pane
      v-for="(item, name) in editableTabs"
      :key="item.name"
      :label="item.title"
      :name="item.name"
    >
   
      <div class="container">
        <img class = "background" :src="`/src/assets/img/background/${item.title}立绘.png`"></img>
        <div class = "content">
          {{item.content}}
        </div>

      </div>
 
    </el-tab-pane>
    <el-tab-pane label="+" title="add button" name=-1
      v-if="editableTabs.length < 4" 
      :closable = "false"
      >
       ++++
    </el-tab-pane>

  </el-tabs>
  <CharacterSelection v-model:visible="visible" v-model:selected="selected" @addSelected="addTab"
  style="min-width: 250px;"
  />
  <div class="card">
    <button type="button" @click="inc()">count is {{ count }}</button>
    <p>
      Edit
      <code>components/HelloWorld.vue</code> to test HMR
    </p>
  </div>
  <!-- <el-progress :text-inside="true" :percentage="progress" :format="format" :stroke-width="26"
  :color= "`#aa22aa`" 
  style="margin:10px;"
  ></el-progress> -->
  
  <el-progress v-for ="character in editableTabs" :key=character.name :text-inside="true" :percentage="progress" :format="format" :stroke-width="26"
  :color= "`${themeMap[character.title]}`" 
  style="margin:10px" 
  ></el-progress>

  
  <p>
    Check out
    <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank"
      >create-vue</a
    >, the official Vue + Vite starter
  </p>
  <p>
    Learn more about IDE Support for Vue in the
    <a
      href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support"
      target="_blank"
      >Vue Docs Scaling up Guide</a
    >.
  </p>
  <p class="read-the-docs">Click on the Vite and Vue logos to learn more</p>
  <el-icon size="20"><i-ep-Edit /></el-icon>
  <el-icon size="20"><i-ep-Delete /></el-icon>
  <el-icon size="20"><i-ep-Search /></el-icon>
  <el-button type="primary">
    <i-ep-Search style="width: 1em; height: 1em; margin-right: 4px;" /> 搜索
  </el-button>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
