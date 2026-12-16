# Magasin : API et back-office

Prototype AdonisJS 7 avec SQLite, pour un magasin unique et ses commandes fournisseurs.
**Toutes les routes métier et le back-office sont publics : ne pas exposer cette application
sur Internet ni l'utiliser avec des données sensibles.** L'authentification existante du projet
n'est pas nécessaire pour ces routes.

## Démarrage

Configurer `.env` à partir de `.env.example` si nécessaire, avec une clé d'application Adonis
valide, puis :

```sh
npm install
node ace migration:run
node ace db:seed
npm run dev
```

Le magasin est créé par la migration. Le seeder ajoute un fournisseur et trois produits de
démonstration avec leurs prix et stocks initiaux ; il ne réinitialise pas les données existantes.
Il peut être relancé. Le fichier SQLite est enregistré dans `tmp` selon `DB_DATABASE`.

- Back-office : http://localhost:3333/admin
- API : http://localhost:3333/api/v1
- Tests : `npm test` (base de test séparée, configurée dans `.env.test`)

## Collection Bruno

Dans Bruno, ouvrir le dossier `bruno` avec **Open Collection**, puis sélectionner
l'environnement **Local**. L'URL et les identifiants sont modifiables dans cet environnement.
Les requêtes de création mettent à jour l'identifiant correspondant après une réponse 201.
Pour tester le parcours complet, créer un produit et un fournisseur, créer leur offre, puis
créer une commande. On peut ensuite la réceptionner ou l'annuler : ces actions sont exclusives.
Les valeurs initiales des identifiants sont des exemples ; les vérifier avant une modification.
Le SKU et la référence fournisseur des exemples doivent être modifiés si déjà utilisés.
Les requêtes de modification changent réellement les données : ne pas lancer toute la collection
à l'aveugle. Le stock indiqué dans la requête d'ajustement remplace le stock existant.

## API JSON

Les listes sont des tableaux JSON sans pagination. Les objets en réponse utilisent les noms
de colonnes en `snake_case` ; les entrées utilisent les noms indiqués ci-dessous. Les prix et
totaux sont des nombres entiers en centimes d'euro. Création : HTTP 201 ; données invalides :
422 ; ressource absente : 404 ; conflit métier : 409.

| Méthode et route | Utilisation | Corps JSON |
| --- | --- | --- |
| GET /store | Lire le magasin | — |
| PUT /store | Renommer le magasin | `{"name":"Mon magasin"}` |
| GET /products | Lister les produits et leur stock | — |
| GET /products/:id | Lire un produit | — |
| POST /products | Créer un produit, avec stock initial nul | `{"name":"Café","sku":"CAFE"}` |
| PUT /products/:id | Modifier nom et référence interne | `{"name":"Café","sku":"CAFE"}` |
| PUT /products/:id/stock | Définir la quantité en stock | `{"stock":12}` |
| GET /suppliers | Lister les fournisseurs | — |
| GET /suppliers/:id | Lire un fournisseur | — |
| POST /suppliers | Créer un fournisseur | `{"name":"Grossiste","email":"contact@example.com"}` |
| PUT /suppliers/:id | Modifier un fournisseur | `{"name":"Grossiste","email":null}` |
| GET /offers | Lister le mercurial | — |
| GET /offers/:id | Lire une offre | — |
| POST /offers | Ajouter un produit au mercurial | `{"supplierId":1,"productId":1,"reference":"REF-1","priceCents":725}` |
| PUT /offers/:id | Modifier une offre | Même corps que POST |
| GET /orders | Lister les commandes | — |
| GET /orders/:id | Lire une commande, ses lignes et son total | — |
| POST /orders | Créer une commande en attente | `{"supplierId":1,"lines":[{"productId":1,"quantity":3}]}` |
| POST /orders/:id/receive | Réceptionner une commande en attente | — |
| POST /orders/:id/cancel | Annuler une commande en attente | — |

Toutes les routes du tableau sont préfixées par `/api/v1`. L'e-mail fournisseur est facultatif.
Une commande contient uniquement des produits présents dans le mercurial du fournisseur, sans
doublon. Ses lignes conservent les prix, noms et références au moment de la commande.
La réception augmente le stock de toutes ses lignes en une transaction ; elle ne peut être
effectuée qu'une seule fois. Une commande annulée ne peut pas être réceptionnée.
Le stock est limité à 1 milliard d'unités ; la réception est refusée si elle dépasse ce plafond.
Les prix sont limités à 10 millions de centimes, les quantités commandées à 1 million par ligne
et les commandes à 100 lignes.

Le back-office permet d'ajouter et modifier ces données, de créer des commandes à plusieurs
lignes, de les réceptionner et de les annuler. Il ne propose pas de suppression.
