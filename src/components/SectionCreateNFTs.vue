<script setup>
import Button from './Button.vue'
</script>
<template>
  <section class="py-[90px]">
    <div class="max-w-[1300px] px-[10px] mx-auto text-white flex items-center justify-between">
      <div class="w-[425px]">
        <h2 class="font-medium text-[48px]">Create And Sell
          Your <span class="text-[#D6EF0E]">Best NFTs</span></h2>
        <p class="text-[16px] mt-[20px]">Start exploring the world of digital art and NFTs today and take control of your digital assets with
          confidence!</p>
        <div class="flex gap-[35px] mt-[40px]">
          <Button>explore now</Button>
          <button>Learn More</button>
        </div>
      </div>
      <div class="w-[740px] h-[560px] relative" data-aos="fade-down" data-aos-duration="1500">
        <img class="absolute bottom-0 z-10 left-0" src="../assets/hero-02.png" alt="">
        <img class="absolute z-0 right-0 top-0" src="../assets/hero-03.png" alt="">
      </div>
    </div>
  </section>
</template>