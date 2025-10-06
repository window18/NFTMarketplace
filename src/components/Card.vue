<script setup>
import Button from './Button.vue'
</script>
<template>
  <div class="p-[20px] bg-[#131E3A] flex flex-col w-[410px] rounded-2xl border-t border-[#D6EF0E] hover:-translate-y-1 transition">
    <img src="../assets/hero-01.png" alt="">
    <div class="flex justify-between text-white mt-[23px] h-[30px]">
      <p class="text-[24px]">Cyberpunk Cocomo</p>
      <span class="flex h-[24px] font-bold gap-[3px]">
        <img src="../assets/icons-card-01.svg" alt="">
        490ETH</span>
    </div>
    <div class="flex justify-between mt-[20px] items-center">
      <div class="text-white w-[110px] gap-[4px] flex flex-col">
        <p class="text-gray-400 text-[14px] font-normal">Ending In</p>
        <p class="flex items-center gap-[13px]"><img src="../assets/clock.svg" alt="">03:24:56</p>
      </div>
      <Button class="w-[170px] bg-transparent border border-[#D6EF0E]">
        <p class="text-[#D6EF0E]">Place A Bid</p>
      </Button>
    </div>
  </div>
</template>