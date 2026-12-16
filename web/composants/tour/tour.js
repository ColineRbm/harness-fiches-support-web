// Noms de paquets npm, traduits en adresses par la table d’import de index.html.
import { marked } from "marked";
import DOMPurify from "dompurify";

export function tourConversation(question) {
  const tour = document.querySelector("#tour").content.cloneNode(true).firstElementChild;
  tour.querySelector(".question").textContent = question;
  return tour;
}

export function afficherReponse(tour, reponse) {
  // marked convertit le Markdown en HTML, DOMPurify retire ce qui pourrait exécuter du code.
  // Sans <img>, une réponse ne peut pas faire charger une adresse externe sans clic.
  const html = DOMPurify.sanitize(marked.parse(reponse), { FORBID_TAGS: ["img"] });
  tour.querySelector(".reponse").innerHTML = html;
  tour.querySelector(".message-assistant").removeAttribute("aria-busy");
}

export function afficherErreur(tour, message) {
  const erreur = document.createElement("p");
  erreur.className = "erreur";
  erreur.textContent = message;
  tour.querySelector(".reponse").append(erreur);
  tour.querySelector(".message-assistant").removeAttribute("aria-busy");
}

export function ajouterAppel(tour, event) {
  const appel = document.createElement("p");
  appel.className = "appel";
  appel.dataset.id = event.id;
  appel.textContent = `${event.outil} : En cours`;
  tour.querySelector(".message-assistant").before(appel);
}

export function completerAppel(tour, evenement) {
  const appel = tour.querySelector(`.appel[data-id="${evenement.id}"]`);
  if (!appel) return;
  const etat = evenement.statut === "execute" ? "Exécuté" : "Refusé";
  appel.textContent = `${evenement.outil} : ${etat}`;
}