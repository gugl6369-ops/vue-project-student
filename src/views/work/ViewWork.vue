<script setup lang="ts">
import {useRoute} from "vue-router";
import {content} from "@/utilites/content-work.ts";

const route = useRoute()
const number = route.params.number

const contentWork = content[`work` + number]
</script>

<template>
  <section class="section">
    <h2>Работа №{{number}}</h2>
    <div class="content">
      <div class="content_left">
        <div
          v-if="contentWork"
          class="work_content"
        >
          <h5  class="content_left-title">Задание</h5>
          <div class="content_list">
            <button
              v-for="item in contentWork.exercises"
              class="button"
            >
              <p class="title_button">{{ item.id }}</p>
            </button>
          </div>
        </div>
      </div>
      <div>

      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.section{
  display: flex;
  width: 90%;
  flex-direction: column;
  justify-content: center;
}
.content{
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 30px 0;
}
.content_left{
  padding: 20px;
  color: white;
  background-color: #3a6e70;
}
.button{
  width: 100%;
  padding: 10px;
  background-color: white;
  border-radius: 15px;
  cursor: pointer;
  border: none;
  transition: 0.3s;
  position: relative;
  z-index: 1;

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
    width: 0;
    height: 100%;
    background-color: darken(rgb(58, 110, 112), 15%);
    transition: all .5s;
    border-radius: 10px;
    z-index: -1;
  }
  &:hover {
    color: #fff;
    &:before {
      width: 100%;
    }
  }

  &:hover .title_button{
    color: white;
  }
}
.title_button{
  font-size: 20px;
  color: #3a6e70;
}
.content_list{
  width: 100%;
  padding: 10px;
  display: grid;
  gap: 10px;
  grid-template-rows: 1fr 1fr 1fr;
}
.work_content{
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}
.content_left-title{
  font-size: 20px;
}

</style>
