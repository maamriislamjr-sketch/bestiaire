<script setup>
// Vue de la route "/invoquer" (écran 2) : mise en page seulement.
// La saisie et la validation sont dans InvocationForm.
import InvocationForm from "@/components/InvocationForm.vue";
</script>

<template>
  <section class="mx-auto max-w-xl">
    <h1 class="poster-title mb-8 font-title text-4xl text-ocre">
      Invoquer une créature
    </h1>

    <invocation-form />
  </section>
</template>
