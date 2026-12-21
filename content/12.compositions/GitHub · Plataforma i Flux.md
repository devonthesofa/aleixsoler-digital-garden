---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/github
  - domini/informatica/desenvolupament/git/treball-en-equip
title: GitHub · Plataforma i Flux
---
# GitHub: La plataforma de col·laboració

**GitHub** és una plataforma al núvol que utilitza Git com a tecnologia central. Facilita la col·laboració mitjançant una interfície web i eines addicionals.

## El Flux de GitHub (GitHub Flow)
1. Crear una [[./Git · Conceptes Bàsics de Branca|branca]] per a un canvi/feature.
2. Realitzar els canvis i fer [[./Git · El Commit i Conventional Commits|commits]].
3. Obrir un **[[./Git · Treball en Remot i Push|Pull]] Request ([[./Git · Traçabilitat de Commits i Pull Requests|PR]])** per demanar feedback.
4. Discutir i implementar millores basades en el feedback.
5. Fusionar ([[./Git · Merge i Mergetool|Merge]]) la PR a la branca principal.
6. Esborrar la branca.

## Diferència: Fork vs Clone
- **Cloning:** Fes una còpia local del repositori. Necessites permís d'escriptura per fer `push`.
- **Forking:** Fes una còpia del repositori al **teu compte de GitHub**. Pots treballar lliurement i després demanar al propietari original que accepti els teus canvis mitjançant una Pull Request.