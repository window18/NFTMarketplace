<script setup>
import Button from './Button.vue'
import Artist from './Artist.vue';
</script>

<template>
  <section class="py-[95px]">
    <div class="max-w-[1300px] px-[10px] mx-auto">
      <div class="h-[116px] w-full flex justify-between items-center">
        <p class="text-white font-medium text-[48px]">Popular <span class="text-[#D6EF0E]">Artists<br></span>
          On This Week</p>
        <Button>see all</Button>
      </div>
      <div class="w-full mt-[65px] flex justify-between">
        <Artist />
      </div>
    </div>
  </section>
</template>