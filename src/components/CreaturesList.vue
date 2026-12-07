<script setup>
// Liste des créatures : lit le store et confie chaque créature à une carte
import CreatureCard from "./CreatureCard.vue";
import { storeToRefs } from "pinia";
import { useBestiaryStore } from "@/stores/bestiary";

// storeToRefs garde un lien vivant avec le store : la liste se met à jour
// quand on bannit ou invoque (sans lui, on aurait une "photo" figée)
const { creatures, creaturesCount } = storeToRefs(useBestiaryStore());
</script>

<template>
  <div class="lg:col-span-2">
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <!-- Singulier ou pluriel selon le nombre de créatures -->
      <p class="font-display text-xl tracking-widest text-algue">
        {{ creaturesCount }}
        {{ creaturesCount > 1 ? "créatures" : "créature" }} à l'affiche
      </p>
    </div>

    <!-- Une carte par créature. La seule prop de l'application : la créature.
         :key = l'id, pour que Vue reconnaisse chaque carte -->
    <div class="grid gap-8 sm:grid-cols-2">
      <creature-card
        v-for="creature in creatures"
        :key="creature.id"
        :creature="creature"
      />
    </div>
  </div>
</template>
