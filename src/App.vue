<script setup>
import HelloWorld from './components/Simulator.vue'
console.log(window.versions.node, window.versions.chrome, window.versions.electron)
let loading = ref(true)
onMounted(async()=>{
  loading.value = false
})
</script>

<template>
  <el-skeleton :loading="loading" :rows="6" animated>
    <div>
      <a href="https://vite.dev" target="_blank">
        <img src="/vite.svg" class="logo" alt="Vite logo" />
      </a>
      <a href="https://vuejs.org/" target="_blank">
        <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
      </a>
    </div>
    <HelloWorld msg="崩铁战斗模拟器" />
  </el-skeleton>

</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
