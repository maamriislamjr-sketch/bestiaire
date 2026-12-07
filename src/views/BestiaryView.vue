<script setup>
// Vue de la route "/" (écran 1) : mise en page seulement, sans logique.
// Les composants lisent eux-mêmes le store : la vue ne leur passe rien.
import CreaturesList from "@/components/CreaturesList.vue";
import FavoritesAside from "@/components/FavoritesAside.vue";
</script>

<template>
  <!-- 3 colonnes sur grand écran : la liste en prend 2, le résumé 1 -->
  <section class="grid gap-10 lg:grid-cols-3">
    <creatures-list />
    <favorites-aside />
  </section>
</template>
