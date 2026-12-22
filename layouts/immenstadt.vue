<script setup>
const { event, location } = await useImmenstadtEvent();
</script>

<template>
  <OrtLayout
    :event="event"
    :ort="location"
    pfad="/immenstadt"
    bild="/immenstadt/images/hero.jpg"
    bild-position="43% 60%"
    :button="{ to: '/immenstadt/anmeldung', label: 'Anmeldung' }"
  >
    <slot />
  </OrtLayout>
</template>
