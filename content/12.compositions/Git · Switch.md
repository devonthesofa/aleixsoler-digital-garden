---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/branques/navegacio
  - domini/informatica/desenvolupament/git/comandes
title: Git · Switch
---
# Git Switch

**Git Switch** és un comandament especialitzat exclusivament en **canviar de branca**. 

Abans de la seva [[../11.atoms/Git · Introducció i Arquitectura|introducció]], s'utilitzava [[./Git · Checkout|git checkout]] tant per canviar de branca com per restaurar fitxers, la qual cosa generava confusió. `git switch` neteja aquesta experiència centrant-se només en el moviment entre branques.

## Comandes Essencials
### 1. Canviar a una branca existent
És la forma més ràpida de moure't entre el teu historial:
```bash
git switch nom-de-la-branca
```
### 2. Crear una branca nova i saltar-hi directament
En lloc de fer dos passos (crear i canviar), ho fas en un:
```bash
git switch -c nova-branca
```
*El flag `-c` significa "create".*
### 3. Tornar a la branca anterior
Ideal si estàs saltant ràpidament entre dues branques:
```bash
git switch -
```
### 4. Crear una branca des d'un punt específic (un [[./Git · El Commit i Conventional Commits|commit]] o [[./Git · Tags|tag]])
```bash
git switch -c nova-branca v1.2.0
```

---

## Git Switch vs. Git Checkout

| Acció                   | Git Switch (Nou)         | [[./Git · Checkout|Git Checkout]] (Antic) |
| :---------------------- | :----------------------- | :---------------------------------------------- |
| **Canviar de branca**   | `git switch <branca>`    | `git checkout <branca>`                         |
| **Crear i canviar**     | `git switch -c <branca>` | `git checkout -b <branca>`                      |
| **Tornar a l'anterior** | `git switch -`           | `git checkout -`                                |
| **Restaurar fitxers**   | (No pot)                 | `git checkout -- fitxer.txt`                    |

> [!NOTE]
> Per a la restauració de fitxers, Git va introduir un altre comandament germà: [[./Git · Restore|git restore]]. Així, el vell `checkout` queda dividit en `switch` (per a branques) i [[./Git · Restore|restore]] (per a fitxers).

---

## Avantatges i Seguretat

1.  **Menys errors:** Com que no pot modificar fitxers, no corres el risc de sobreescriure canvis locals per accident mentre intentes canviar de branca.
2.  **Més intuïtiu:** El nom del comandament (`switch`) descriu exactament què estàs fent.
3.  **Comprovacions de seguretat:** Si tens canvis pendents que entrarien en conflicte amb la branca a la qual vols anar, `git switch` t'avisarà i aturarà l'operació (a menys que facis un `discard` o un [[./Git · Stash|stash]]).

---

## Documentació Relacionada
- [Git Switch Documentation (Oficial)](https://git-scm.com/docs/git-switch)
- [Git 2.23 Release Notes (Explicació del canvi)](https://github.blog/2019-08-16-highlights-from-git-2-23/)