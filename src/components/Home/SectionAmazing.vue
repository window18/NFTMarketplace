<script setup>
import Button from './Button.vue'
import Cards from './Cards.vue'
</script>

<template>
  <section class="py-[95px]">
    <div class="max-w-[1300px] px-[10px] mx-auto">
      <div class="h-[116px] w-full flex justify-between items-end">
        <p class="text-white font-medium text-[48px]"><span class="text-[#D6EF0E]">Amazing</span> and Super<br>
          Unique Art of This <span class="text-[#D6EF0E]">Week</span></p>
        <Button>see all</Button>
      </div>
    <Cards class="mt-[65px]"></Cards>
    </div>
  </section>
</template>