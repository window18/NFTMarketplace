<script setup>
  import Button from './Button.vue'
</script>

<template>
  <section class="py-[92px]">
    <div class="max-w-[1300px] px-[10px] mx-auto flex justify-between items-center">
      <div class="w-[630px] h-[460px] relative" data-aos="flip-left">
        <img class="absolute" src="../assets/hero-04.png" alt="">
        <img class="absolute right-0 bottom-0" src="../assets/hero-05.png" alt="">
      </div>

      <div class="w-[520px] h-[300px] text-white">
        <p class="text-[48px]">Subscribe And <span class="text-[#D6EF0E]">get our
          Updates</span> Every Week</p>
        <p class="text-[16px] mt-[20px]">We have a blog related to NFT so we can share thoughts and routines on our blog which is updated weekly</p>
        <div class="relative h-[60px] mt-[40px]">
          <input class="w-full bg-[#131E3A] h-[60px] outline-none text-white pl-[20px] rounded-xl absolute" type="text" placeholder="Enter your e-mail">
          <Button class="absolute right-1 top-1">Subscribe</Button>
        </div>
      </div>
    </div>
  </section>
</template>