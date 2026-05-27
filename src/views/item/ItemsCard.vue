<script setup lang="ts">

const props = defineProps<{
  number: number,
}>()

</script>

<template>
  <router-link style="text-decoration: none" :to="`/card/${props.number}`">
    <article class="card">
      <h3 class="title">Работа №{{ number }}</h3>
    </article>
  </router-link>
</template>

<style scoped lang="scss">
.card{
  border: 2px solid #3a6e70;
  border-radius: 10px;
  padding: 25px;
  position: relative;
  cursor: pointer;
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: white;
    border-radius: 10rem;
    z-index: -2;
  }
  &:before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 10px;
    height: 100%;
    background-color: darken(rgba(58, 110, 112, 0.87), 15%);
    transition: all .5s;
    border-radius: 5px;
    z-index: -1;
  }
  &:hover {
    color: #fff;
    &:before {
      width: 100%;
    }
  }
  &:hover > .title{
    color: white;
  }
}
.title{
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  color: #3a6e70;
  transition: 0.3s;
  text-decoration: none;
}

</style>
