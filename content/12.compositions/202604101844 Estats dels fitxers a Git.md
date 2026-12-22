---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/fitxers
  - domini/informatica/desenvolupament/git/fluxos
  - domini/informatica/desenvolupament/git/fonaments
title: Estats dels fitxers a Git
permalink: 12.compositions/202604101844-Git-·-Estats-dels-Fitxers
---
# Els Estats de Git

Dins d'un repositori, un fitxer pot passar per diversos estats:

## 1. Untracked (No rastrejat)
Estat inicial. Git sap que el fitxer existeix al disc però no en fa cap seguiment.

## 2. Tracked (Rastrejat)
Git monitoritza el fitxer. Dins d'aquest estat hi ha sub-estats:
- **Unmodified:** El fitxer està al repositori i no ha canviat des de l'últim [[./202602102129 Commits i Conventional Commits|commit]].
- **Modified:** El fitxer ha canviat des de l'últim [[./202602102129 Commits i Conventional Commits|commit]], però els canvis no s'han afegit a l'índex.
- **Staged ([[./202604101914 Índex de Git|Index]]):** Els canvis s'han afegit a l'àrea de preparació. Estan llestos per al següent [[./202602102129 Commits i Conventional Commits|commit]].
- **Committed:** Els canvis s'han desat a la base de dades del repositori.
