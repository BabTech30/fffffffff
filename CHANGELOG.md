# 📋 CHANGELOG - Multitech34

> Ce fichier sert de mémoire du projet. Claude doit le lire en début de session pour reprendre le contexte.

---

## 🎯 INFORMATIONS PROJET

**Nom :** Multi-Technique Montpellier (Multitech34)
**Propriétaire :** Bastien
**Domaine :** multi-technique-montpellier.fr
**Téléphone :** 06 49 95 52 98
**Adresse :** 18 plan de New York, 34970 Lattes

### Services (par priorité leads) :
1. Dépannages d'urgence multitechniques
2. Installations (chauffage, climatisation, plomberie)
3. Maintenance (contrats, interventions ponctuelles)

### Zone d'intervention :
- Montpellier + 25km
- Littoral : Grau du Roi, Palavas, Grande Motte
- Villes : Lattes, Pérols, Castelnau, Mauguio

### Cibles clients :
- Particuliers résidentiels
- Syndics de copropriétés
- PME

---

## 📁 STRUCTURE ACTUELLE DU SITE

```
17 pages HTML :
├── index.html (accueil)
├── plomberie.html
├── chauffage.html
├── climatisation.html
├── depannage.html (multiservices)
├── contact.html
├── boutique.html (forfaits/produits)
├── reservation.html
├── confirmation.html
├── faq.html
├── pro.html (NOUVEAU - B2B syndics/copro/bailleurs)
└── Pages locales : lattes, montpellier, perols, castelnau, mauguio, littoral

Fichiers support :
├── styles.css
├── multitech34.js
├── sitemap.xml
├── robots.txt
└── llms.txt
```

---

## 🔄 HISTORIQUE DES VERSIONS

### VERSION 3.2 - 29 décembre 2025
**État :** ✅ Stable - Prêt pour production

#### Modifications majeures :
- [x] **Email** : Tous les fichiers → `Multitech34000@gmail.com`
- [x] **Menu** : PRO ajouté dans navigation (desktop + mobile)
- [x] **PRO** : Titre modifié → "Dépannage Multitechnique & Astreinte 24/7"
- [x] **MULTISERVICES** : Concept → "Second œuvre" (peinture, électricité, finition, plomberie)

#### Boutique :
- [x] Offres Syndics : couleurs harmonisées (fond clair, lisible)
- [x] Prix corrigés : Bronze 89€, Silver 139€, Gold 199€
- [x] Lots : 1-3 / 4-10 / +10
- [x] Cartes produits : taille réduite de moitié (4 colonnes)
- [x] Nouveaux produits : Adoucisseur 1500€, Monosplit 2.5kW 1299€

#### Page Contact :
- [x] Design amélioré : dégradé de couleurs
- [x] Section urgence : fond rouge (plus de blanc/blanc)
- [x] Madison AI : fond vert

#### Corrections :
- [x] Scripts Cloudflare email supprimés
- [x] Prix Gold harmonisé sur pro.html (199€)

#### Fichiers modifiés :
- Tous les HTML (email + menu)
- boutique.html (offres syndics + produits + design)
- contact.html (design)
- depannage.html (concept second œuvre)
- pro.html (titre + prix)
- multitech34.js (email)

---

### VERSION 3.1 - 29 décembre 2025
**État :** ⚠️ Remplacée par v3.2

#### Corrections Boutique :
- [x] Remplacé Tailwind CDN → styles.css (harmonisation)
- [x] Navigation corrigée : ajout Multiservices + FAQ
- [x] Émojis menu mobile corrigés (UTF-8)
- [x] Footer harmonisé (version standard)
- [x] Widget Madison : header ajouté
- [x] Script tronqué réparé (fin du fichier)
- [x] Ajout classes CSS : bg-cream, bg-warm-gray, etc.

#### Fichiers modifiés :
- boutique.html (refonte majeure)
- styles.css (ajout classes boutique)

---

### VERSION 3.0 - 29 décembre 2025
**État :** ⚠️ Remplacée par v3.1

#### Nouvelles fonctionnalités :
- [x] **Nouvelle page pro.html** : Page SEO dédiée syndics/copropriétés/bailleurs/conciergeries
- [x] **Refonte page Contact** : Section urgence en 2 colonnes (Urgence + placeholder Madison AI)
- [x] **Nouvelles catégories formulaire** : Contrat PAC, Info Produit, Offre Pro B2B
- [x] **Lien "En savoir plus"** vers pro.html depuis contact.html

#### Corrections visuelles :
- [x] Bouton "Voir mes expertises" : nouvelle classe CSS `btn-outline-white` (vert/vert → blanc/vert)
- [x] Section "Spécialité Littoral" (climatisation) : ajout classes CSS `bg-cyan-900`, `text-cyan-100`
- [x] Image parasol → remplacée par logo Multitech34

#### Boutique :
- [x] Renommé : "Kit DIY Pro" → "Kit d'entretien et autres" (partout)
- [x] Supprimé : "Contrat Entretien Chaudière Gaz"
- [x] Prix Multi-split : 189€ → 189-219€ (fourchette)

#### CTA mis à jour :
- [x] Dépannage : "Demander un Contrat Pro" → "Demander un contrat pro ou un contact"
- [x] Littoral : "Devenir Partenaire" → "Devenir partenaire et/ou demander des informations"

#### Encodage UTF-8 (corrections supplémentaires) :
- [x] Footers toutes pages : "© 2025" et "❤️ Lucille ❤️"
- [x] Plomberie : "TH > 30°f" corrigé
- [x] Caractères à, œ, etc. dans textes

#### Fichiers modifiés : 
- index.html, plomberie.html, climatisation.html, boutique.html
- contact.html, depannage.html, littoral.html
- styles.css, sitemap.xml
- **NOUVEAU** : pro.html

---

### VERSION 2.0 - 29 décembre 2025
**État :** ⚠️ Remplacée par v3.0

#### Corrections d'encodage UTF-8 :
- [x] Tous les accents français (é, è, à, ç, ê, â, etc.)
- [x] Emojis du menu mobile (🏠💧🔥❄️🛠️🛒❓)
- [x] Dédicace footer (❤️ Lucille ❤️)
- [x] Symboles (€, →, ☎️)

#### Fichiers modifiés : 16/16 HTML

---

### VERSION 1.0 - 28 décembre 2025
**État :** ⚠️ Remplacée par v2.0

#### 51 modifications appliquées :

**Prix mis à jour :**
- Kit entretien Pro : 29€ → 59€
- Main d'œuvre chauffe-eau : 350€ → 250€
- Kit survie plomberie : 29€ → 89€
- Dépannage Chauffage : nouveau à 89€
- PAC Air/Air : 129€ → 189€
- Contrat Sérénité : 149€ → 249€/an
- Forfait Hygiène+ : 139€ → 129€
- Kit Clim : 39€ → 59€
- PAC Air/Eau : 149€ → 179€
- Gainable : 169€ → 159€
- Syndic Bronze : 49€ → 89€
- Syndic Silver : 99€ → 139€
- Syndic Gold : 199€ → 249€

**Contenus modifiés :**
- Supprimé : références "caméra thermique"
- Renommé : "Kit Urgence" → "Kit de survie"
- Renommé : "Agréé Assurances" → "Rapport pour Assurances"
- Supprimé : produit "Contrat Entretien Chaudière Gaz"
- Ajouté : "Adoucisseur Fourni-Posé" à 1499€
- Navigation : "Kits DIY Pro" → "Kits et Produits"

**Footer standardisé sur toutes les pages :**
- Logo CAPEB ajouté
- Lien FAQ & Conseils
- Liste complète des zones
- Dédicace Lucille

---

## 🐛 BUGS CONNUS / À CORRIGER

### En attente de test :
- [ ] Fonctionnement onglets navigation Boutique
- [ ] Formulaire contact (envoi backend)

### Corrigés (v3.0) :
- [x] Contraste bouton "Voir mes expertises" (vert sur vert) → btn-outline-white
- [x] Visibilité section "Spécialité Littoral" → classes CSS cyan ajoutées
- [x] Catégories formulaire contact → 7 catégories + lien Pro
- [x] Encodage UTF-8 footers
- [x] Footer non harmonisé (v1.0)

---

## 📝 NOTES POUR CLAUDE

### Lors d'une nouvelle session :
1. Lire ce fichier CHANGELOG.md en premier
2. Vérifier la version actuelle
3. Consulter les bugs connus avant de commencer

### Conventions de travail :
- Toujours travailler sur les fichiers du projet (pas de copie externe)
- Créer un ZIP après chaque session de modifications
- Mettre à jour ce CHANGELOG après chaque modification

### Points d'attention :
- Le site utilise Tailwind CSS (classes utilitaires)
- Schema.org implémenté (LocalBusiness, Service, Product)
- Pages locales pour SEO géolocalisé
- Madison = chatbot assistant (dans multitech34.js)

---

## 🔗 LIENS UTILES

- **GitHub :** [à renseigner après upload]
- **Site live :** https://www.multi-technique-montpellier.fr
- **Google My Business :** [à renseigner]

---

*Dernière mise à jour : 29 décembre 2025*
