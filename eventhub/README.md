# EventHub

Plateforme de consultation et de réservation des événements des clubs étudiants.
Mini-projet du module « Framework côté client », 2e année DSI, ISET Radès, 2026 – 2027.

Réalisé par **Yassine Lengliz**.

## Lancement

Prérequis : Node.js 22.22.3 ou plus récent (ou 24.15 et plus), exigé par Angular 22.

```bash
cd eventhub
npm install
npx ng serve --open      # http://localhost:4200
npx ng build             # version de production dans dist/
```

Pour voir le chargement différé (`@defer`) dans l'onglet Réseau, lancer `npx ng serve --no-hmr` :
avec le rechargement à chaud, Angular charge ces blocs immédiatement.

## Comptes de démonstration

| E-mail             | Mot de passe  | Rôle         |
| ------------------ | ------------- | ------------ |
| `etudiant@iset.tn` | `etudiant123` | étudiant     |
| `club@iset.tn`     | `club123`     | organisateur |

L'authentification est simulée : les comptes sont dans le code envoyé au navigateur et les guards
ne protègent que l'affichage. Dans une vraie application, le serveur devrait vérifier l'identité
et les droits à chaque requête.

## Exigences réalisées

| Code  | Exigence                                                       | État |
| ----- | -------------------------------------------------------------- | ---- |
| EF-01 | En-tête, zone centrale, pied de page en `@defer (on viewport)`  | Fait |
| EF-02 | Liste, composant `carte-evenement`, badges, favoris             | Fait |
| EF-03 | Pipes `filtreEvenements`, `triEvenements` et `etatPlaces`       | Fait |
| EF-04 | Détail, barre de remplissage, bouton « Réserver »               | Fait |
| EF-05 | Connexion, `authGuard` avec retour, `organisateurGuard`         | Fait |
| EF-06 | Réservation, validateurs `nomComplet` et `placesDisponibles`    | Fait |
| EF-07 | Mes réservations, annulation, compteur de l'en-tête             | Fait |
| EF-08 | Création d'un événement, validateur `dateFuture`                | Fait |
| EF-09 | Page 404                                                       | Fait |
| EF-10 | Bonus (voir ci-dessous)                                        | Fait |

### Bonus choisis

- Persistance des réservations et des événements créés dans `localStorage`, dans les services.
- Bloc « Événements recommandés » sur la page détail, avec `@defer`, `@placeholder` et `@loading`.
- Interface adaptée au mobile et à l'ordinateur.

## Organisation du code

```
src/app/
├── modeles/       interfaces, liste des catégories, fonctions placesRestantes et estTermine
├── donnees/       jeu de données initial (8 événements)
├── services/      Evenements, Reservations, Session, et l'accès à localStorage
├── guards/        authGuard, organisateurGuard
├── validateurs/   nomComplet, placesDisponibles, dateFuture
├── pipes/         filtreEvenements, triEvenements, etatPlaces
├── composants/    en-tete, pied-page, carte-evenement, badge-categorie, evenements-recommandes
└── pages/         liste, detail, reservation, mes-reservations, nouvel-evenement, connexion, introuvable
```

L'état partagé est conservé dans des signals privés, exposés en lecture seule avec `asReadonly()`.
Le compteur de l'en-tête est un `computed()` du service `Reservations` : il se met à jour quand la
liste ou l'utilisateur change, sans communication directe entre composants.

## Points délicats et limites

- **Validateur `placesDisponibles`** : le nombre de places restantes dépend de l'identifiant de
  l'URL, qui n'est pas encore disponible à la création du formulaire. Le validateur est donc ajouté
  dans `ngOnInit()`.
- **Dates et `localStorage`** : le JSON transforme les dates en texte. Les services recréent les
  objets `Date` à la lecture.
- **Dates en français** : `DatePipe` a besoin de `registerLocaleData(localeFr)` et de `LOCALE_ID`.
- **Session en mémoire** : un rechargement de la page déconnecte l'utilisateur, comme le prévoit le
  cahier des charges. Ses réservations sont retrouvées à la connexion suivante.
- **Remise à zéro** : pour revenir aux données de départ, supprimer les clés `eventhub-evenements`
  et `eventhub-reservations` (F12, onglet Application, Local Storage).

## Captures d'écran

| Liste                    | Détail                     |
| ------------------------ | -------------------------- |
| ![Liste](docs/liste.png) | ![Détail](docs/detail.png) |

| Réservation                          | Création                       |
| ------------------------------------ | ------------------------------ |
| ![Réservation](docs/reservation.png) | ![Création](docs/creation.png) |

Autres captures dans `docs/` : messages d'erreur, mes réservations, version mobile.
