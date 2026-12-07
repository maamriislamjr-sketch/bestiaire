<script setup>
// Formulaire d'invocation : saisie, vérification des règles du README, ajout au store
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useBestiaryStore } from "@/stores/bestiary";

const { add } = useBestiaryStore();
// useRouter donne accès au routeur pour changer d'écran depuis le code
const router = useRouter();

// Valeurs saisies (locales au formulaire, pas dans le store)
const name = ref("");
const type = ref("Lac");
const hp = ref("");
const attack = ref("");
const defense = ref("");
const legend = ref("");

// Messages d'erreur, un par champ (vide = pas d'erreur)
const errors = ref({});

// Vérifie chaque règle et écrit un message pour chaque champ invalide.
// Renvoie true si tout est valide.
function validate() {
  errors.value = {}; // on repart de zéro à chaque essai
  const cleanName = name.value.trim(); // trim : un nom fait d'espaces est refusé

  if (cleanName === "") {
    errors.value.name = "Le nom est obligatoire.";
  } else if (cleanName.length < 2 || cleanName.length > 30) {
    errors.value.name = "Le nom doit contenir entre 2 et 30 caractères.";
  }
  // Un champ nombre vide vaut "" : on le refuse avant de comparer
  if (hp.value === "" || hp.value < 1 || hp.value > 200) {
    errors.value.hp = "Entre 1 et 200.";
  }
  if (attack.value === "" || attack.value < 0 || attack.value > 50) {
    errors.value.attack = "Entre 0 et 50.";
  }
  if (defense.value === "" || defense.value < 0 || defense.value > 50) {
    errors.value.defense = "Entre 0 et 50.";
  }
  if (legend.value.length > 80) {
    errors.value.legend = "80 caractères maximum.";
  }

  // Valide seulement si aucun message n'a été écrit
  return (
    !errors.value.name &&
    !errors.value.hp &&
    !errors.value.attack &&
    !errors.value.defense &&
    !errors.value.legend
  );
}

// Appelée à l'envoi du formulaire
function invoke() {
  if (!validate()) return; // formulaire invalide : rien n'entre dans le store

  // Le store donne l'id et isFavorite : le formulaire n'envoie que la saisie
  add({
    name: name.value.trim(),
    type: type.value,
    hp: hp.value,
    attack: attack.value,
    defense: defense.value,
    legend: legend.value.trim(),
  });

  // Retour automatique à l'écran 1
  router.push({ name: "bestiary" });
}
</script>

<template>
  <!-- .prevent empêche l'envoi classique, qui rechargerait la page -->
  <form
    @submit.prevent="invoke"
    class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
  >
    <span
      class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
      >DOSSIER CONFIDENTIEL</span
    >

    <div>
      <!-- Chaque champ est relié à sa valeur par v-model.
           Son message d'erreur ne s'affiche que s'il existe (v-if). -->
      <label for="nom" class="block font-display text-xl tracking-widest"
        >Nom</label
      >
      <input
        id="nom"
        v-model="name"
        type="text"
        placeholder="Ex. : L'Ombre du ponton"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      />
      <p class="mt-1 text-base text-sang" v-if="errors.name">
        ⚠ {{ errors.name }}
      </p>
    </div>

    <div>
      <label for="type" class="block font-display text-xl tracking-widest"
        >Type</label
      >
      <!-- Liste fermée : seuls les 5 types du README sont possibles -->
      <select
        id="type"
        v-model="type"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
      >
        <option>Lac</option>
        <option>Marais</option>
        <option>Spectre</option>
        <option>Bête</option>
        <option>Savant</option>
      </select>
    </div>

    <div class="grid grid-cols-3 gap-4">
      <div>
        <label for="pv" class="block font-display text-xl tracking-widest"
          >♥ PV</label
        >
        <input
          id="pv"
          type="number"
          v-model="hp"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.hp" class="mt-1 text-base text-sang">
          ⚠ {{ errors.hp }}
        </p>
      </div>
      <div>
        <label for="atk" class="block font-display text-xl tracking-widest"
          >♠ Attaque</label
        >
        <input
          id="atk"
          type="number"
          v-model="attack"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.attack" class="mt-1 text-base text-sang">
          ⚠ {{ errors.attack }}
        </p>
      </div>
      <div>
        <label for="def" class="block font-display text-xl tracking-widest"
          >♦ Défense</label
        >
        <input
          id="def"
          type="number"
          v-model="defense"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.defense" class="mt-1 text-base text-sang">
          ⚠ {{ errors.defense }}
        </p>
      </div>
    </div>

    <div>
      <label for="legende" class="block font-display text-xl tracking-widest"
        >Légende (facultatif)</label
      >
      <textarea
        id="legende"
        v-model="legend"
        rows="3"
        placeholder="Une phrase qui fait frissonner…"
        class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      ></textarea>
      <p v-if="errors.legend" class="mt-1 text-base text-sang">
        ⚠ {{ errors.legend }}
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-5">
      <button
        type="submit"
        class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
      >
        ☠ Invoquer
      </button>
      <router-link
        :to="{ name: 'bestiary' }"
        class="text-encre/70 hover:text-sang"
        >← Retour au bestiaire</router-link
      >
    </div>
  </form>
</template>
