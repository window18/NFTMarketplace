<script setup>
import Button from './Button.vue'
</script>

<template>
  <header class="h-[105px]" data-aos="fade-down">
    <div class="max-w-[1300px] px-[10px] mx-auto h-full justify-between flex items-center">
      <ul class="text-white flex gap-[40px]">
        <li class="border-b border-[#D6EF0E] capitalize cursor-pointer">marketplace</li>
        <li class="capitalize text-slate-400 cursor-pointer hover:text-white transition">artists</li>
        <li class="capitalize text-slate-400 cursor-pointer hover:text-white transition">cammunity</li>
        <li class="capitalize text-slate-400 cursor-pointer hover:text-white transition">collections</li>
      </ul>
      <Button>contact</Button>
    </div>
  </header>
</template>