<script setup>
const standorte = [
  {
    stadt: "Immenstadt",
    ort: "Mittagbahn",
    url: "/immenstadt",
    bild: "/immenstadt/images/hero.jpg",
    position: "52% 60%",
  },
  {
    stadt: "Nesselwang",
    ort: "Alpspitzbahn",
    url: "/nesselwang",
    bild: "/nesselwang/images/hero.jpg",
    position: "40% 60%",
  },
];
</script>

<template>
  <div class="gabel">
    <div class="logo">
      <img
        src="/fire-trail-allgaeu-symbol-color.svg"
        alt="Symbol Fire Trail Allgäu"
      />
    </div>

    <div class="tabs is-fullwidth is-boxed">
      <ul>
        <li
          v-for="s in standorte"
          :key="s.stadt"
          :style="{
            'background-image': `url(${s.bild})`,
            'background-position': s.position,
          }"
        >
          <a :href="s.url">
            <span class="stadt">{{ s.stadt }}</span>
            <span class="ort">{{ s.ort }}</span>
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.gabel {
  position: relative;
}

.logo {
  position: absolute;
  z-index: 1;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  padding: 20px;
  background-color: #000;
}

.tabs {
  margin-bottom: 0 !important;
}

.tabs ul {
  border-bottom: none;
}

.tabs li {
  background-size: cover;
  transition: opacity 0.2s;
}

/* Fokus: beim Hovern wird das jeweils andere Bild zurückgenommen */
.tabs ul:hover li:not(:hover),
.tabs ul:focus-within li:not(:focus-within) {
  opacity: 0.4;
}

.tabs a {
  flex-direction: column;
  justify-content: flex-start;
  border: none !important;
  border-radius: 0 !important;
  background-color: transparent !important;
  /* Beschriftung sitzt auf 3/4 der Bildhöhe */
  min-height: 80vh;
  padding-top: 60vh;
  padding-bottom: 1rem;
  color: #000;
}

.stadt {
  font-size: 1.5rem;
  font-weight: 800;
}

.ort {
  font-size: 0.85rem;
}

.stadt,
.ort {
  background: #fff;
  padding: 0 0.4rem;
}
</style>
