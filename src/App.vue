<script setup>
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
</script>

<template>
  <app-header />

  <main class="mx-auto max-w-6xl px-4 py-10">
    <router-view />
  </main>

  <app-footer />
</template>
