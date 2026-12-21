---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/branques/fusio
  - domini/informatica/desenvolupament/git/conflictes
  - domini/informatica/desenvolupament/paquets
  - domini/informatica/programacio/llenguatges/javascript/paquets/npm
title: Git · Resolució de Conflictes en package-lock
---
# Resolució de conflictes al `package-lock.json`
Els conflictes al fitxer `package-lock.json` són molt habituals quan dues persones afegeixen o actualitzen dependències simultàniament. Com que és un fitxer autogenerat de milers de línies, **mai s'ha d'intentar arreglar manualment**.

## Passos per solucionar-ho
Si et trobes enmig d'un [[./202510211931 Git · Merge i Mergetool|merge]] o [[./202602102129 Git · Rebase|rebase]] i el `package-lock.json` té conflictes, segueix aquest flux:
### 1. Triar una base
Primer, decidim quedar-nos amb la versió del fitxer de la [[./202602172132 Git · Conceptes Bàsics de Branca|branca]] que està entrant (la que estem fusionant). Això neteja els marcadors de conflicte (`<<<<<<<`):
```bash
git checkout --theirs package-lock.json
```
*(Si vols prioritzar la teva branca actual, pots fer servir `--ours`, però el pas següent és el que realment importa).*
### 2. Regenerar el fitxer
Ara que el fitxer no té marcadors de conflicte però potser no coincideix amb el teu `package.json`, forcem el gestor de paquets a recalcular-ho tot:
```bash
npm install
```
*Aquest comandament llegeix el `package.json` (que ja hauries d'haver resolt prèviament si tenia conflictes), instal·la el que falta i **regenera l'estructura correcta** del lockfile.*
### 3. Marcar com a resolt
Un cop el fitxer s'ha tornat a generar correctament, l'afegim al [[./202602102129 Git · El Commit i Conventional Commits|commit]]:
```bash
git add package-lock.json
```

---

## Atenció: El `package.json` primer
Aquest mètode només funciona si el fitxer **`package.json`** (el senzill) ja ha estat resolt i no té conflictes. 

1. Arregla els conflictes de `package.json` manualment (tria quines llibreries vols mantenir).
2. Fes el `git add package.json`.
3. Llavors segueix els passos del `package-lock` explicats a dalt.

---

## Per què fem servir `npm install`?
En lloc de tornar-nos bojos buscant parèntesis tancats al JSON, deixem que `npm` comprovi l'estat de la carpeta `node_modules` i el `package.json`. Ell és l'únic que sap exactament quina estructura de dependències és vàlida i segura.

---

## Documentació Relacionada
- [NPM Documentation: package-lock.json](https://docs.npmjs.com/cli/v9/configuring-npm/package-lock-json)
- [[./202602172132 Git · Restore|303.63.GIT - Restore]] (Per si vols descartar canvis abans de començar)

