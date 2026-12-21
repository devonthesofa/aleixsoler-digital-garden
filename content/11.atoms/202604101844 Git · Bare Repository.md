---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/arquitectura
  - domini/informatica/desenvolupament/git/remots
  - domini/informatica/desenvolupament/git/repositoris
title: Git · Bare Repository
---
# Repositori Nu (Bare Repository)

Un **Bare Repository** és un repositori que **no té Working [[./202604101844 Git · Terminologia i Objectes|Tree]]** (no hi ha fitxers editables, només la carpeta `.git`). S'usa habitualment com a repositori central en un servidor.

## Avantatges
- Tothom pot fer [[../12.compositions/202602102129 Git · Treball en Remot i Push|push]] sense preocupar-se de quina [[../12.compositions/202602172132 Git · Conceptes Bàsics de Branca|branca]] hi ha "oberta" al servidor.
- Escala millor per a molts col·laboradors.
- Actua com a "font de la veritat".

## Creació
1. `mkdir projecte.git && cd projecte.git`
2. `git init --bare`
3. Definir branca principal: `git symbolic-ref HEAD refs/heads/main`

## Enviar codi al Bare Repo des d'un repo local
1. `git remote add origin ../projecte.git`
2. `git push -u origin main` (L'opció `-u` o `--set-upstream` configura el rastreig per defecte).

