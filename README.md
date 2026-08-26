# Congo Maritime RH

Interface web responsive de gestion des ressources humaines conçue pour Congo Maritime Services Company par Ananta Group.

La solution propose trois espaces distincts :

- **Administration** : effectifs, collaborateurs, contrats, congés, paie, masse salariale, évaluations, documents, alertes et calendrier RH.
- **Ressources humaines** : campagnes de recrutement, pipeline candidats, entretiens, viviers de talents et réponses automatisées en cas de refus.
- **Collaborateur** : congés, avances sur salaire, bulletins de paie, documents, évaluations, réclamations et agenda.

## Accès

| Profil | Identifiant | Mot de passe |
| --- | --- | --- |
| Administrateur | `admin` | `password` |
| Ressources humaines | `rh` | `password` |
| Collaborateur | `colab` | `password` |

## Technologies

- Next.js 16 et React 19
- TypeScript
- Next.js App Router
- CSS responsive sans dépendance UI externe
- Cloudflare Workers pour l’exécution hébergée

## Installation locale

Prérequis : Node.js `>= 22.13.0`.

```bash
npm ci
npm run dev
```

Le site est ensuite accessible à l’adresse indiquée dans le terminal.

## Vérification

```bash
npm run lint
npm test
```

La commande `npm run build` génère une sortie Next.js native compatible avec Vercel.

## Structure principale

```text
app/
  page.tsx       Interface et interactions
  globals.css    Design system et responsive
  layout.tsx     Métadonnées et structure HTML
public/
  congo-maritime-logo.jpeg
  ananta-group-logo.jpeg
tests/
  rendered-html.test.mjs
```

## Statut

Cette version fournit le front complet avec des parcours interactifs et des données de présentation. Les intégrations métier, la base de données, la sécurité applicative et les connexions aux services externes seront configurées lors de la réalisation de la version de production.

© 2026 Ananta Group — Solution conçue pour Congo Maritime Services Company.
