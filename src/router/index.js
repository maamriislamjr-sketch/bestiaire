import { createRouter, createWebHashHistory } from "vue-router";

// Une route = une adresse + un nom + la vue à afficher
const routes = [
  {
    path: "/",
    name: "bestiary",
    // Chargement à la demande : la vue a son propre fichier après le build
    component: () => import("@/views/BestiaryView.vue"),
  },
  {
    path: "/invoquer",
    name: "invocation",
    // Téléchargée seulement à la première visite de l'écran 2
    component: () => import("@/views/InvocationView.vue"),
  },
];

const router = createRouter({
  // Mode hash (adresses avec #) : le serveur reçoit toujours index.html,
  // donc un rechargement sur /#/invoquer fonctionne sur Netlify
  history: createWebHashHistory(),
  routes,
});

export default router;
