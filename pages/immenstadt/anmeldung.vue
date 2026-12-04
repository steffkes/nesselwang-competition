<script setup>
definePageMeta({
  layout: "immenstadt",
});

useSeoMeta({
  title: "Anmeldung",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <h1 class="title">Anmeldung</h1>

      <div class="notification is-info is-light">
        <p>
          Die Anmeldung für den Fire Trail Immenstadt ist noch nicht geöffnet.
          Sobald es losgeht, findest du hier das Anmeldeformular.
        </p>
      </div>

      <p>
        Bitte beachtet dann
        <NuxtLink href="/immenstadt/wettkampf/tickets">
          unsere Ticket-Preise</NuxtLink
        >
        sowie
        <NuxtLink href="/immenstadt/wettkampf/regeln">
          die Wettkampf-Regeln</NuxtLink
        >.
      </p>
    </div>
  </section>
</template>

<style scoped></style>
