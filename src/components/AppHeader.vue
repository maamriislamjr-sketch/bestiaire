<script setup>
// En-tête commun aux deux écrans : titre et navigation (aucune logique)
</script>

<template>
  <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
    <div
      class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5"
    >
      <!-- Le titre ramène au bestiaire -->
      <router-link :to="{ name: 'bestiary' }" class="block">
        <span class="block font-display text-sm tracking-[0.4em] text-algue"
          >UNE SÉANCE DE MINUIT</span
        >
        <span
          class="poster-title block font-title text-4xl text-ocre sm:text-5xl"
          >Le Bestiaire du Lac Noir</span
        >
      </router-link>
      <!-- router-link change d'écran sans recharger la page.
           On vise la route par son nom : si l'adresse change, seul le routeur change.
           Le lien de la page actuelle est doré (voir main.css). -->
      <nav class="flex gap-3 font-display text-xl tracking-widest">
        <router-link
          :to="{ name: 'bestiary' }"
          class="border-2 border-papier/70 px-4 py-1 hover:border-ocre hover:text-ocre"
          >Bestiaire</router-link
        >
        <router-link
          :to="{ name: 'invocation' }"
          class="border-2 border-papier/70 px-4 py-1 hover:border-ocre hover:text-ocre"
          >Invoquer</router-link
        >
      </nav>
    </div>
  </header>
</template>
