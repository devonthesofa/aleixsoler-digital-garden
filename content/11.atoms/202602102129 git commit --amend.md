---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/comandes
  - domini/informatica/desenvolupament/git/commits
title: git commit --amend
permalink: 11.atoms/202602102129-Git-·-Amend
---
> El comandament `git commit --amend` s’utilitza per **modificar l’últim commit** que has fet.

És útil quan vols:

* Afegir canvis a l’últim commit sense crear-ne un de nou.
* Corregir o millorar el missatge del commit.

> [!NOTE] Important
> Quan fas un `--amend`, **canvies l’identificador (hash)** de l’últim commit.
> Si aquest commit ja s’ha compartit (per exemple, amb un `git push` a un repositori remot), pots generar [[../12.compositions/202510211931 Resolució de conflictes en package-lock|conflictes]] amb altres persones que l’hagin descarregat.
>
> *Evita modificar commits sobre els quals altres desenvolupadors ja hagin basat el seu treball, ja que crea una situació confusa i difícil de desfer.*

És una eina pensada per **petites correccions abans de compartir el teu treball**.

---

## Modificar un commit ja confirmat (afegir canvis que t’has deixat)

> Ja has fet un commit, però t’adones que t’has deixat fitxers o canvis fora.
> El missatge del commit és correcte; el problema és el contingut.

1. Edites `hello.py`
2. `git add hello.py`
3. `git commit`
4. T’adones que t’has deixat canvis a `main.py`
5. `git add main.py`
6. `git commit --amend --no-edit`

> ⚠️ Important: el commit **canvia de hash** (no és exactament el mateix commit).

### Què fa `--amend --no-edit`

* Reescriu l’últim commit.
* Afegeix els nous canvis.
* Manté el mateix missatge del commit.

---

## Modificar el missatge d’un commit ja confirmat

> En aquest cas, el codi és correcte.
> El problema és el missatge del commit (typo, poc descriptiu, etc.).

1. `git commit --amend -m "an updated commit message"`

### Què fa `--amend -m`

* No toca cap fitxer.
* Només canvia el missatge del commit.
* Reescriu l’últim commit (i, per tant, el seu hash).