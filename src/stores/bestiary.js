import { defineStore } from "pinia";
import { ref, computed } from "vue";

// Les 6 créatures de départ du README, aucune en favori.
// Servent au premier lancement et quand la sauvegarde est vide ou invalide.
const DEFAULT_CREATURES = [
  {
    id: 1,
    name: "La Chose des roseaux",
    type: "Marais",
    hp: 40,
    attack: 12,
    defense: 6,
    legend: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.",
    isFavorite: false,
  },
  {
    id: 2,
    name: "Le Veilleur du phare",
    type: "Spectre",
    hp: 55,
    attack: 18,
    defense: 4,
    legend: "Son faisceau balaie le lac. Il cherche quelqu'un.",
    isFavorite: false,
  },
  {
    id: 3,
    name: "L'Écailleux du lac noir",
    type: "Lac",
    hp: 80,
    attack: 25,
    defense: 15,
    legend: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.",
    isFavorite: false,
  },
  {
    id: 4,
    name: "La Momie du grenier",
    type: "Spectre",
    hp: 35,
    attack: 15,
    defense: 20,
    legend: "Enroulée de bandelettes, elle attend dans la poussière.",
    isFavorite: false,
  },
  {
    id: 5,
    name: "Le Loup-garou du brouillard",
    type: "Bête",
    hp: 120,
    attack: 22,
    defense: 18,
    legend: "On l'entend hurler quand la brume monte du marais.",
    isFavorite: false,
  },
  {
    id: 6,
    name: "Le Savant maudit",
    type: "Savant",
    hp: 70,
    attack: 30,
    defense: 10,
    legend: "Il voulait réveiller les morts. Il a réveillé pire.",
    isFavorite: false,
  },
];

// Mémoire commune de l'application ("setup store", comme cart.js du panier) :
// state = données (ref), getters = valeurs déduites (computed), actions = gestes (fonctions)
export const useBestiaryStore = defineStore("bestiary", () => {
  // ---- State ----
  // La seule donnée : la liste des créatures. Chacune porte son isFavorite,
  // donc bannir une créature retire aussi son favori, sans rien à synchroniser.
  // structuredClone copie les créatures de départ : DEFAULT_CREATURES reste intact.
  const creatures = ref(structuredClone(DEFAULT_CREATURES));

  // ---- Getters ----
  // Jamais stockés : recalculés à chaque changement, donc toujours justes
  const creaturesCount = computed(() => creatures.value.length);
  const favorites = computed(() => creatures.value.filter((c) => c.isFavorite));

  const favoritesCount = computed(() => favorites.value.length);

  // reduce additionne en partant de 0 : sans favori, le total vaut 0
  const totalHp = computed(() =>
    favorites.value.reduce((sum, c) => sum + c.hp, 0),
  );

  const totalAttack = computed(() =>
    favorites.value.reduce((sum, c) => sum + c.attack, 0),
  );

  // 0 s'il n'y a aucun favori, pour éviter une division par zéro (NaN)
  const averageAttack = computed(() =>
    favoritesCount.value ? totalAttack.value / favoritesCount.value : 0,
  );

  // ---- Actions ----
  // Outil interne (pas dans le return) : retrouve une créature par son id
  const findById = (id) => creatures.value.find((c) => c.id === id);

  // Ajoute ou retire des favoris (! inverse true / false)
  function toggleFavorite(id) {
    const creature = findById(id);
    if (creature) creature.isFavorite = !creature.isFavorite;
  }

  // Bannit : crée une nouvelle liste sans cette créature et remplace l'ancienne
  function remove(id) {
    creatures.value = creatures.value.filter((c) => c.id !== id);
  }

  // Nouvel id = plus grand id existant + 1 (jamais de doublon)
  function add(creature) {
    const nextId =
      creatures.value.reduce((max, c) => Math.max(max, c.id), 0) + 1;
    creatures.value.push({ ...creature, id: nextId, isFavorite: false });
  }

  // Seul ce qui est retourné est utilisable par les composants (et sauvegardable)
  return {
    creatures,
    creaturesCount,
    favorites,
    favoritesCount,
    totalHp,
    totalAttack,
    averageAttack,
    toggleFavorite,
    remove,
    add,
  };
},
{
  // pinia-plugin-persistedstate : sauvegarde automatique dans localStorage
  persist: {
    key: "bestiaire-v1", // nom dans le localStorage (v1 : changer de clé si le format change)
    pick: ["creatures"], // seulement la donnée : les getters se recalculent
    // Données absentes ou d'une ancienne version : retour aux créatures de départ
    afterHydrate: ({ store }) => {
      if (!Array.isArray(store.creatures)) {
        store.creatures = structuredClone(DEFAULT_CREATURES);
      }
    },
  },
});
