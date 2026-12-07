// Point d'entrée de l'application : chargé par index.html
import "./main.css"; // Tailwind + décor du template
import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

import App from "./App.vue";
import router from "./router";

// Crée l'application à partir du composant racine
const app = createApp(App);

// Pinia est installé ici, au démarrage, pour être partagé par toutes les vues.
// Le plugin permet à un store de se sauvegarder dans le localStorage (option persist).
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

app.use(pinia);
app.use(router); // rend <router-view> et <router-link> disponibles partout

// Affiche l'application dans <div id="app"> de index.html
app.mount("#app");
