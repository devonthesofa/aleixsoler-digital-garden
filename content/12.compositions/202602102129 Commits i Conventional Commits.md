---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/comandes
  - domini/informatica/desenvolupament/git/commits/convencions
  - domini/informatica/desenvolupament/git/convencions
title: Commits i Conventional Commits
permalink: 12.compositions/202602102129-Git-·-El-Commit-i-Conventional-Commits
---
## `git commit` - confirmar canvis

> [!NOTE] Important
> El comandament `git commit` crea un **punt estable a l’historial** del repositori, capturant l’estat actual de l’índex (*[[./202604101844 Estats dels fitxers a Git|staging area]]*).
> Un commit representa **una unitat lògica de canvi**.

Només es confirmen els fitxers que prèviament s’han afegit a l’índex amb `git add`.

## Ús bàsic

### Crear un commit

```bash
git commit
```

- Obre l’editor per escriure el missatge.
- El commit inclou **només** els canvis en [[./202604101844 Estats dels fitxers a Git|staging]].
### Crear un commit amb missatge directe

```bash
git commit -m "missatge del commit"
```

## Bones pràctiques del missatge
Un commit hauria de representar [[./202602102129 Conventional Commits|un canvi coherent]]
## Confirmar fitxers modificats sense passar per `git add`

```bash
git commit -a -m "missatge"
```

- Afegeix automàticament els fitxers **ja seguits**.
- **No** inclou fitxers nous.

Útil per canvis ràpids, però pot amagar què estàs confirmant.
## Veure què s’està a punt de confirmar

```bash
git status
```

```bash
git diff --staged
```

Comprova-ho sempre abans de fer `commit`.
## Cancel·lar un commit abans de fer [[./202602102129 Treball amb repositoris remots i git push|push]]

Si encara no has compartit el commit:
- Pots desfer-lo amb [[./202602102129 git reset|git reset]]
- Pots ajustar-lo amb [[../11.atoms/202602102129 git commit --amend|git commit --amend]]
