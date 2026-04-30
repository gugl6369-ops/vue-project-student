<script setup lang="ts">
import ItemsCard from "@/views/item/ItemsCard.vue";
</script>

<template>
  <section class="section">
    <h2 class="title">Работы JS</h2>
    <div class="content_list">
        <items-card
          v-for="item in 3"
          :number="item"
        />

    </div>
  </section>
</template>
<style scoped>
.section{
  width: 90%;
}
.title{
  font-size: 1.75rem;
  color: #516667;
}
.content_list{
  display: grid;
  padding: 20px 0;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
</style>
