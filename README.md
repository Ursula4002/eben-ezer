# ÉBÉNÉZER

Application monolithique AdonisJS 7 / Edge pour recueillir les témoignages de l’année. PostgreSQL stocke une contribution par date; l’index unique en base protège aussi les réservations simultanées.

## Développement

Prérequis : Node.js 24 ou plus récent, npm et PostgreSQL.

1. Créer une base et un utilisateur PostgreSQL, par exemple `eben_ezer`.
2. Copier `.env.example` vers `.env`, renseigner `APP_KEY` (générer avec `node ace generate:key`) ainsi que `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` et `DB_DATABASE`.
3. Installer les paquets avec `npm install`.
4. Créer les tables avec `node ace migration:run`.
5. Démarrer avec `npm run dev`.

Le calendrier est disponible sur `/`, le formulaire sur `/temoigner/:day` et la rétrospective sur `/retrospective`. Les témoignages sont publiés immédiatement. Le champ consentement est obligatoire et la limite de 15 000 caractères est validée côté serveur.

## Déploiement

Déployer l’application AdonisJS avec Node.js 24+, définir les variables PostgreSQL et `APP_KEY` dans l’environnement du service, puis exécuter `node ace migration:run` durant la phase de livraison avant de démarrer le serveur (`npm run start`). Garder les identifiants de base et la clé hors du dépôt.

## Vérifications

Les parcours à vérifier sont : publication avec consentement, refus des champs vides et des textes dépassant 15 000 caractères, conservation des sauts de ligne, affichage chronologique et concurrence sur une même case. La contrainte PostgreSQL `UNIQUE(calendar_day)` est l’autorité finale en cas de requêtes simultanées.

## Déploiement gratuit sur Railway

Railway Free inclut actuellement 5 $ de crédits d’usage par mois et permet d’héberger l’application et PostgreSQL dans un même projet. Les services se mettent en veille après une période d’inactivité et se réveillent à la visite suivante ; le premier chargement peut donc être plus lent. Si le crédit du mois est épuisé, les services s’arrêtent jusqu’au renouvellement. Le domaine Railway fourni convient au plan Free ; les domaines personnalisés sur les services conteneurisés nécessitent Hobby.

1. Poussez le dépôt GitHub et créez un projet Railway à partir du dépôt.
2. Dans Railway, ajoutez un service PostgreSQL. Dans les variables de l’application, référencez le service PostgreSQL : `DB_HOST=${{Postgres.PGHOST}}`, `DB_PORT=${{Postgres.PGPORT}}`, `DB_USER=${{Postgres.PGUSER}}`, `DB_PASSWORD=${{Postgres.PGPASSWORD}}` et `DB_DATABASE=${{Postgres.PGDATABASE}}`. Remplacez `Postgres` par le nom exact du service si nécessaire.
3. Dans le service application, configurez `HOST=0.0.0.0`, `NODE_ENV=production`, `APP_KEY` avec une clé générée (`node ace generate:key`) et `APP_URL` avec l’URL publique HTTPS du service. Railway fournit `PORT` automatiquement.
4. Définissez le build command `npm run build`, le pre-deploy command `npm run migrate` et le start command `npm start` dans les paramètres du service.
5. Générez le domaine public dans **Settings → Networking**, renseignez-le dans `APP_URL`, puis redéployez.

Le script `npm start` lance le build AdonisJS et `npm run migrate` applique les migrations avec `--force` en production. Les fichiers audio et texture du livre sont inclus dans `public/assets`.
