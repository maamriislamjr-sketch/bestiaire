<script setup>
// Composant racine : ce qui est commun aux deux écrans
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
</script>

<template>
  <!-- En-tête et pied de page restent affichés quand on change d'écran -->
  <app-header />

  <main class="mx-auto max-w-6xl px-4 py-10">
    <!-- Zone où le routeur affiche la vue de l'adresse actuelle -->
    <router-view />
  </main>

  <app-footer />
</template>
