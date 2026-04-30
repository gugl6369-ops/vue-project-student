<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="header">
    <div class="wrapper">
      <nav>
        <h3 class="title" >Кравченко сделала!</h3>
      </nav>
    </div>
  </header>
  <main class="main">
    <RouterView />
  </main>
</template>

<style scoped>
.header{
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: end;
  padding: 25px;
}
.main{
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
}
.title{
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  color: cadetblue;
}
</style>
