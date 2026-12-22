<script setup>
definePageMeta({ layout: "gabel" });

const { event } = await useEvent();

const ziele = [
  {
    titel: "Immenstadt",
    text: "Mittagbahn",
    url: "/immenstadt",
    bild: "/immenstadt/images/hero.jpg",
    position: "52% 60%",
  },
  {
    titel: "Nesselwang",
    text: "Alpspitzbahn",
    url: "/nesselwang",
    bild: "/nesselwang/images/hero.jpg",
    position: "40% 60%",
  },
];
</script>

<template>
  <CompetitionsGabel
    :event="event"
    :ziele="ziele"
    logo="/fire-trail-allgaeu-logo-white.svg"
  />
</template>
