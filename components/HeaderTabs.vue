<script setup>
const props = defineProps({
  active: { type: String, default: "nesselwang" },
});
</script>

<template>
  <div class="tabs is-fullwidth is-boxed">
    <ul>
      <li :class="{ 'is-active': props.active === 'immenstadt' }">
        <a href="/immenstadt">Immenstadt</a>
      </li>
      <li :class="{ 'is-active': props.active === 'nesselwang' }">
        <a href="/nesselwang">Nesselwang</a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.is-active a {
  color: inherit !important;
}
</style>
