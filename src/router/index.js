import { createRouter, createWebHashHistory } from "vue-router";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      name: "bestiary",
      // Chargement à la demande : la vue a son propre fichier après le build
      component: () => import("@/views/BestiaryView.vue"),
    },
  ],
});

export default router;
