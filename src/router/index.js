import { createRouter, createWebHashHistory } from "vue-router";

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
    component: () => import("@/views/InvocationView.vue"),
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
