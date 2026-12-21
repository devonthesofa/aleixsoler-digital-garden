---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/comandes
  - domini/informatica/desenvolupament/git/commits/convencions
  - domini/informatica/desenvolupament/git/convencions
title: Git · El Commit i Conventional Commits
---
## `git commit` - confirmar canvis

> [!NOTE] Important
> El comandament `git commit` crea un **punt estable a l’historial** del repositori, capturant l’estat actual de l’índex (*[[./Git · Estats dels Fitxers|staging area]]*).
> Un commit representa **una unitat lògica de canvi**.

Només es confirmen els fitxers que prèviament s’han afegit a l’índex amb `git add`.

## Ús bàsic

### Crear un commit

```bash
git commit
```

- Obre l’editor per escriure el missatge.
- El commit inclou **només** els canvis en [[./Git · Estats dels Fitxers|staging]].
### Crear un commit amb missatge directe

```bash
git commit -m "missatge del commit"
```

## Bones pràctiques del missatge
Un commit hauria de representar [[./Git · Conventional Commits|un canvi coherent]]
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
## Cancel·lar un commit abans de fer [[./Git · Treball en Remot i Push|push]]

Si encara no has compartit el commit:
- Pots desfer-lo amb [[./Git · Reset|git reset]]
- Pots ajustar-lo amb [[../11.atoms/Git · Amend|git commit --amend]]
