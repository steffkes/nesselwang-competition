<script setup>
definePageMeta({
  layout: "immenstadt",
});

useSeoMeta({
  title: "Wettkampf-Impressionen",
  description: "Aus dem Tobel, über die Almwiesen & hinauf zum Mittag",
});

const containerRef = ref(null);
const slides = ref([
  "/immenstadt/images/impressionen/01_PXL_20260621_051727525.jpg",
  "/immenstadt/images/impressionen/02_PXL_20260621_052230395.jpg",
  "/immenstadt/images/impressionen/03_PXL_20260621_052545415.jpg",
  "/immenstadt/images/impressionen/04_PXL_20260621_052723005.jpg",
  "/immenstadt/images/impressionen/05_PXL_20260621_053016606.jpg",
  "/immenstadt/images/impressionen/06_PXL_20260621_053259165.jpg",
  "/immenstadt/images/impressionen/07_PXL_20260621_053519268.jpg",
  "/immenstadt/images/impressionen/08_PXL_20260621_054031021.jpg",
  "/immenstadt/images/impressionen/09_PXL_20260621_054101576.jpg",
  "/immenstadt/images/impressionen/10_PXL_20260621_055017053.jpg",
  "/immenstadt/images/impressionen/11_PXL_20260621_055215128.jpg",
  "/immenstadt/images/impressionen/12_PXL_20260621_060016055.jpg",
  "/immenstadt/images/impressionen/13_PXL_20260621_060729978.jpg",
  "/immenstadt/images/impressionen/14_PXL_20260621_061533675.jpg",
  "/immenstadt/images/impressionen/15_PXL_20260621_062655364.jpg",
  "/immenstadt/images/impressionen/16_PXL_20260621_063225500.jpg",
  "/immenstadt/images/impressionen/17_PXL_20260621_063316648.jpg",
  "/immenstadt/images/impressionen/18_PXL_20260621_070707383.jpg",
]);

const swiper = useSwiper(containerRef, {
  loop: true,
  effect: "fade",
  fadeEffect: {
    crossFade: true,
  },
  freeMode: {
    enabled: true,
    momentum: false,
  },
});

onMounted(() => {
  console.log(swiper.instance);
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <h1 class="title">Der erste Eindruck zählt</h1>
      <p class="subtitle">
        Impressionen aus dem Tobel, von den Almwiesen & vom Mittag
      </p>

      <div class="content">
        <p>
          Mehr zur Strecke
          <NuxtLink href="/immenstadt/wettkampf/strecke"
            >findest du hier</NuxtLink
          >
        </p>
      </div>

      <ClientOnly>
        <div id="wrapper">
          <swiper-container
            ref="containerRef"
            :init="false"
            :pagination="{
              clickable: true,
            }"
          >
            <swiper-slide
              v-for="(slide, idx) in slides"
              :key="idx"
              :style="{
                backgroundImage: `url(${slide})`,
              }"
            >
            </swiper-slide>
          </swiper-container>

          <div id="navigation">
            <a id="prev" @click="swiper.prev()">‹</a>
            <a id="next" @click="swiper.next()">›</a>
          </div>
        </div>
      </ClientOnly>

      <div class="content mt-4">
        <p>
          Mehr zur Strecke
          <NuxtLink href="/immenstadt/wettkampf/strecke"
            >findest du hier</NuxtLink
          >
        </p>
      </div>
    </div>
  </section>
</template>

<style lang="css">
#wrapper,
swiper-slide {
  height: 100vh;
}

@media screen and (max-width: 767px) {
  #wrapper,
  swiper-slide {
    height: 50vh;
  }
}

#wrapper {
  position: relative;
}

swiper-slide {
  background-size: cover;
  background-position: 50% 50%;
}

#navigation a {
  position: absolute;
  color: rgba(255, 255, 255, 0.25);
  top: 0;
  z-index: 5;
  height: 100%;
  width: 50vw;
  font-size: 1000%;
  align-content: center;
}

#navigation a:hover {
  color: rgba(255, 255, 255, 0.75);
}

#wrapper #prev {
  left: 0;
  padding-left: 2vw;
}

#wrapper #next {
  right: 0;
  padding-right: 2vw;
  text-align: right;
}
</style>
