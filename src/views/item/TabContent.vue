<script setup lang="ts">

const props = defineProps<{
  variant: number,
  number: number,
  text: string,
  code?: string | undefined,
  shem?: string | undefined,
}>()

</script>

<template>
  <section class="flex flex-col items-center justify-center w-full">
    <p class="flex p-5" v-html="text">
    </p>
    <div class="items-center justify-center w-full border-[20px] border-emerald-800 rounded-md grid grid-cols-2 gap-2.5">
      <div
        v-if="code"
        class="flex flex-col items-center justify-center w-full p-6 border-2 rounded-md">
        <code>
          {{ code }}
        </code>
      </div>
      <div
        v-if="shem"
        class="flex flex-col items-center justify-center w-full p-6 border-2 border-emerald-800 rounded-md">
        <img :src="shem" alt="схема" />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">

</style>
