<script setup>
definePageMeta({
  layout: "immenstadt",
});

useSeoMeta({
  title: "Bestzeiten",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <div class="content">
        <h2>Die Bestzeiten</h2>
      </div>

      <div class="tabs">
        <ul>
          <li class="is-active">
            <a href="/immenstadt/wettkampf/bestzeiten">
              <span>Gesamt</span>
            </a>
          </li>
        </ul>
      </div>

      <div class="notification is-info is-light">
        <p>
          Der erste Fire Trail Immenstadt findet im Mai 2027 statt. Danach
          stehen hier die Bestzeiten.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
