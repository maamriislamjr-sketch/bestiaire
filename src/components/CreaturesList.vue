<script setup>
import CreatureCard from "./CreatureCard.vue";

// Contenu fixe, déplacé dans le store au commit 7
const creatures = [
  {
    id: 1,
    name: "La Chose des roseaux",
    type: "Marais",
    hp: 40,
    attack: 12,
    defense: 6,
    legend: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.",
  },
  {
    id: 2,
    name: "Le Veilleur du phare",
    type: "Spectre",
    hp: 55,
    attack: 18,
    defense: 4,
    legend: "Son faisceau balaie le lac. Il cherche quelqu'un.",
  },
  {
    id: 3,
    name: "L'Écailleux du lac noir",
    type: "Lac",
    hp: 80,
    attack: 25,
    defense: 15,
    legend: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.",
  },
  {
    id: 4,
    name: "La Momie du grenier",
    type: "Spectre",
    hp: 35,
    attack: 15,
    defense: 20,
    legend: "Enroulée de bandelettes, elle attend dans la poussière.",
  },
  {
    id: 5,
    name: "Le Loup-garou du brouillard",
    type: "Bête",
    hp: 120,
    attack: 22,
    defense: 18,
    legend: "On l'entend hurler quand la brume monte du marais.",
  },
  {
    id: 6,
    name: "Le Savant maudit",
    type: "Savant",
    hp: 70,
    attack: 30,
    defense: 10,
    legend: "Il voulait réveiller les morts. Il a réveillé pire.",
  },
];
</script>

<template>
  <div class="lg:col-span-2">
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        6 créatures à l'affiche
      </p>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">
      <creature-card
        v-for="creature in creatures"
        :key="creature.id"
        :creature="creature"
      />
    </div>
  </div>
</template>
