---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/comandes
  - domini/informatica/desenvolupament/git/historial
  - domini/informatica/desenvolupament/git/recuperacio
title: Git · Reflog
---
## `git reflog`

> [!NOTE] Important — `git reflog`
> `git reflog` mostra el registre local de moviments de referències: [[./Git · El Commit i Conventional Commits|commits]] on has estat, canvis de [[./Git · Conceptes Bàsics de Branca|branca]], [[./Git · Rebase|rebase]], [[./Git · Reset|reset]], [[../11.atoms/Git · Amend|commit --amend]], etc. És la via principal per **recuperar commits "perduts"** després de reescriure historial.
### Comandes essencials
**Veure el reflog de `HEAD` (el més habitual):**
```bash
git reflog
```
**Versió més explícita (equivalent habitual):**
```bash
git reflog show HEAD
```
**Veure el reflog d’una branca concreta:**
```bash
git reflog show <branca>
```
**Veure el reflog amb format de [[./Git · Visualització amb Log|log]] (molt útil per filtrar):**
```bash
git log -g
```
**Incloure totes les referències (no només `HEAD`):**
```bash
git reflog --all
```
**Mostrar dates més llegibles:**
```bash
git reflog --date=iso
```

### Com s’interpreta
Al reflog veuràs entrades tipus:
- `HEAD@{0}`, `HEAD@{1}`, `HEAD@{2}`… (posicions al temps, 0 és l’última)
- Missatges com: `rebase`, `reset`, `checkout`, `commit`, `amend`, etc.

### Recuperar un estat anterior (ús pràctic)
1. Troba l’entrada bona:
```bash
git reflog --date=iso
```
2. Torna-hi (opció típica i directa, destructiva del working [[../11.atoms/Git · Terminologia i Objectes|tree]]):
```bash
git reset --hard HEAD@{N}
```
Això usa [[./Git · Reset|git reset]]: és la combinació clàssica `reflog + reset` per desfer un `rebase`, un `amend` o un `reset` mal fet.
Si aquesta branca està publicada al [[./Git · Treball en Remot i Push|remot]], el `push` normal pot fallar. L’opció segura acostuma a ser la que tens documentada a [[./Git · Treball en Remot i Push|git push]] amb `--force-with-lease`.

### Límits i advertiments importants
* El reflog és **local**: no és "historial compartit" com el repositori remot.
* Les entrades del reflog poden desaparèixer amb el temps(expiració). Per això, si has de recuperar alguna cosa, **fes-ho aviat**.
* Hi ha comandes per caducar o netejar reflogs (normalment no cal tocar-les), com:
  ```bash
  git reflog expire --expire=now --all
  ```
Òbviament aquesta acció pot fer més difícil recuperar coses. Evita-la si no tens clar què estàs fent.