<script setup>
import CreaturesList from "@/components/CreaturesList.vue";
import FavoritesAside from "@/components/FavoritesAside.vue";
</script>

<template>
  <section class="grid gap-10 lg:grid-cols-3">
    <creatures-list />
    <favorites-aside />
  </section>
</template>
