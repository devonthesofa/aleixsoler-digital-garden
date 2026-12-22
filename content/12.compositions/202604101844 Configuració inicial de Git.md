---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/comandes
  - domini/informatica/desenvolupament/git/configuracio
  - domini/informatica/desenvolupament/git/repositoris
title: Configuració inicial de Git
permalink: 12.compositions/202604101844-Git-·-Configuració-i-Inici
---
# Configuració Inicial

## Identitat
Abans de fer [[./202602102129 Commits i Conventional Commits|commits]], cal definir qui ets. Aquesta configuració es desa al fitxer `.gitconfig`.
- **Global (tots els projectes):**
	- `git config --global user.name "El Teu Nom"`
	- `git config --global user.email "correu@exemple.com"`
- **Local (només un projecte):**
	- `git config user.name "Nom"`
- **Llistar configuració:** 
	- `git config --list`

## Iniciar un repositori
- Crear un repositori nou: `git init`
- Especificar la [[./202602172132 Conceptes bàsics de les branques de Git|branca]] inicial: `git init -b main` o `git init --initial-branch=main`

## Clonar un repositori existent
Pots clonar mitjançant URL (HTTPS/[[./202510211931 Configuració de claus SSH per a Git|SSH]]) o rutes locals:
- `git clone <url>`
- `git clone ../repositori-local .` (clona el repo local a la carpeta actual)