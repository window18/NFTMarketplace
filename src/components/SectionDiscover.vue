<script setup>
import Button from './Button.vue'
</script>

<template>
  <section class="text-white py-[100px]">
    <div class="max-w-[1300px] px-[10px] mx-auto flex flex-row justify-between">
      <!-- Container for text -->
      <div class="w-[545px] flex flex-col gap-[75px]">
        <!-- Text -->
        <div class="w-full flex flex-col gap-[40px]">
          <!-- Text Discovery -->
          <div class="flex flex-col gap-[20px]">
            <p class="font-medium text-[64px]">Discover and
              Collect The Best NFTs <span class="text-[#D6EF0E]">Digital Art.</span></p>
            <p class="font-normal text-[16px]">Get started with the easiest and most secure platform to buy and trade
              digital ART and NFT’s. Start
              exploring the world of digital art and NFTs today and take control of your digital assets with confidence!
            </p>
          </div>
          <!-- Button -->
          <div class="flex gap-[35px]">
            <Button>explore now</Button>
            <button>Learn More</button>
          </div>
        </div>
        <!-- Value -->
        <div class="flex justify-between" data-aos="flip-up">
          <div class="border-r-2 border-[#D6EF0E] pr-[30px]">
            <span class="text-[#D6EF0E] text-[50px] font-medium">8.9<span class="text-white">K</span></span>
            <p class="text-[16px]">Art work</p>
          </div>
          <div class="border-r-2 border-[#D6EF0E] pr-[30px]">
            <span class="text-[#D6EF0E] text-[50px] font-medium">65<span class="text-white">K</span></span>
            <p class="text-[16px]">
              Artist
            </p>
          </div>
          <div class="pr-[30px]">
            <span class="text-[#D6EF0E] text-[50px] font-medium">12.5<span class="text-white">K</span></span>
            <p class="text-[16px]">Auction</p>
          </div>
        </div>
      </div>
      <!-- IMG -->
      <div class="w-[575px] justify-center relative flex">
        <img src="../assets/01.png" alt="" class="w-[465px] h-[544px] z-0" data-aos="fade-left">
        <img src="../assets/icons-01.svg" alt="" class="absolute left-0 top-[223px]" data-aos="fade-right">
        <div class="absolute p-[20px] bg-[#131E3A] bottom-0 right-0 rounded-2xl border-t border-[#D6EF0E]" data-aos="fade-down-left">
          <div class="flex gap-[105px] mb-[25px]" >
            <div class="flex flex-col gap-[8px]"><p class="text-[#D6EF0E]">Ends in</p><p>05:45:47</p></div>
            <div class="flex flex-col gap-[8px]"><p class="text-[#D6EF0E]">Current bid</p><p>0.24ETH</p></div>
          </div>
          <Button class="w-full bg-transparent border border-[#D6EF0E]"><p class="text-[#D6EF0E]">Place A Bid</p></Button>
        </div>
      </div>
    </div>
  </section>
</template>