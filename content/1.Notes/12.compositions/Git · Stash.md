---
share:
  - "true"
tags:
  - domini_informatica_desenvolupament_git_comandes
  - domini_informatica_desenvolupament_git_eines
  - domini_informatica_desenvolupament_git_fluxos
title: Git · Stash
---
# Git Stash
**Git Stash** és com un "calaix de sastre" o una prestatgeria temporal on pots desar els teus canvis actuals (que encara no estan llestos per ser un [[./Git · El Commit i Conventional Commits|commit]]) per deixar el directori de treball net i poder canviar de context ràpidament.
## Flux de treball bàsic
Si estàs treballant en una funcionalitat i de cop has de canviar de [[./Git · Conceptes Bàsics de Branca|branca]] per arreglar un bug urgent:
1. **Desa els canvis al calaix:**
   ```bash
   git stash
   ```
   *Això deixa el teu directori de treball tal com estava en l'últim commit.*
2. **Fes la feina urgent** en l'altra branca.
3. **Torna i recupera els teus canvis:**
   ```bash
   git stash pop
   ```

---

## Comandes Essencials

| Comandament              | Descripció                                                                    |
| :----------------------- | :---------------------------------------------------------------------------- |
| `git stash` o `git push` | Desa els canvis (fitxers modificats i en el *stage*).                         |
| `git stash list`         | Llista tots els [[202604101844 Git · Estats dels Fitxers|estats]] que tens desats. |
| `git stash pop`          | Aplica l'últim stash i **l'elimina** de la llista.                            |
| `git stash apply`        | Aplica l'últim stash però el **manté** a la llista.                           |
| `git stash drop`         | Elimina l'últim stash de la llista sense aplicar-lo.                          |
| `git stash clear`        | Buida completament el calaix (elimina tots els stashes).                      |

---

## Trucs Avançats

### 1. Donar nom als Stashes
Si fas diversos stashes, és difícil recordar què era cada cosa. Pots afegir-hi un missatge:
```bash
git stash push -m "Refactorització del botó de login"
```

### 2. Incloure fitxers nous (untracked)
Per defecte, `git stash` només desa fitxers que ja estaven sota el control de Git. Si has creat fitxers nous, has de fer:
```bash
git stash -u   # --include-untracked
```

### 3. Recuperar un stash específic
Si en tens molts, pots triar quin aplicar usant l'índex que surt al `list`:
```bash
git stash apply stash@{2}
```

### 4. Veure què hi ha dins d'un stash
Abans d'aplicar-lo, pots mirar quins canvis conté:
```bash
git stash show -p   # El flag -p mostra el diff complet
```

---

## Gestió de [[./Git · Resolució de Conflictes en package-lock|Conflictes]]

De vegades, quan fas un `git stash pop`, Git pot trobar conflictes si el codi de la branca ha canviat mentre tu no hi eres.
1. Git t'avisarà dels conflictes.
2. Resol els conflictes manualment com en un *[[./Git · Merge i Mergetool|merge]]*.
3. **Atenció:** Quan hi ha conflictes, `git stash pop` **no elimina** el stash de la llista automàticament. Hauràs de fer un `git stash drop` manualment un cop estiguis segur que tot està bé.

---

## Git Stash vs. [[./Git · Worktree|Git Worktree]]

| Característica | Git Stash                             | [[./Git · Worktree|Git Worktree]]     |
| :------------- | :------------------------------------ | :------------------------------------------ |
| **Objectiu**   | Pausa temporal en la mateixa carpeta. | Multitasa en carpetes diferents.            |
| **Velocitat**  | Molt ràpid per canvis petits.         | Més lent (cal crear carpeta/dependències).  |
| **Context**    | Ideal per "netejar" la branca actual. | Ideal per comparar branques o tests llargs. |

---

## Documentació Relacionada
- [Git Stash Oficial](https://git-scm.com/docs/git-stash)
- [Atlassian Git Stash Tutorial](https://www.atlassian.com/git/tutorials/saving-changes/git-stash)

