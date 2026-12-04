<script setup>
definePageMeta({
  layout: "nesselwang",
});

useSeoMeta({
  title: "Anmeldung",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <p class="mb-4">
        Bitte beachtet
        <NuxtLink href="/nesselwang/wettkampf/tickets">
          unsere Ticket-Preise</NuxtLink
        >
        sowie
        <NuxtLink href="/nesselwang/wettkampf/regeln">
          die Wettkampf-Regeln</NuxtLink
        >.
      </p>

      <iframe
        src="//events.raceresult.com/registrations/?event=387452&n=Einzel_Anmeldung&k=lOvTMKQARkrW"
        width="100%"
        height="700"
      ></iframe>
    </div>
  </section>
</template>

<style scoped></style>
