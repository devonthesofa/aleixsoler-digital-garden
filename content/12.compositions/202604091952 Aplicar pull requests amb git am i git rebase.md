---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/branques/rebase
  - domini/informatica/desenvolupament/git/comandes
  - domini/informatica/desenvolupament/git/fluxos
  - domini/informatica/desenvolupament/git/remots
  - domini/informatica/desenvolupament/git/treball-en-equip
title: Aplicar pull requests amb git am i git rebase
permalink: 12.compositions/202604091952-Git-·-Aplicar-PRs-amb-git-am-i-rebase
---
# Aplicar Pull Requests ([[./202604091952 Traçabilitat de commits i pull requests|PR]]) amb `git am` i `rebase`

## [[../11.atoms/202604101844 Introducció a l’arquitectura de Git|Introducció]]: Què és un "Patch"?
Abans de l'existència de plataformes visuals com [[./202604101844 GitHub i el seu flux de treball|GitHub]] o GitLab, els desenvolupadors de programari lliure (com els del nucli de Linux) col·laboraven enviant canvis per **correu electrònic**. Un **patch** (o pedaç) és un fitxer de text que conté no només les línies de codi que han canviat (el *[[./202604091952 Comparació de canvis amb git diff|diff]]*), sinó també la metadada del [[./202602102129 Commits i Conventional Commits|commit]]: autor, data i missatge.
### Per què es segueixen fent servir?
- **Sistemes aïllats:** Quan vols moure codi entre servidors que no tenen connexió de xarxa entre ells.
- **[[./202604090956 Comparativa de fluxos de treball amb Git|Fluxos de treball]] "Mailing List":** Encara és l'estàndard en projectes gegants com Linux o PostgreSQL.
- **Netedat:** Permet aplicar canvis d'una [[./202602172132 Conceptes bàsics de les branques de Git|branca]] a una altra sense "embrutar" l'historial amb merges, mantenint una línia de commits totalment plana.

---
## Mètode 1: Fent servir `git am` (Patches)
`git am` significa "Apply Mail" (aplica correu). Està dissenyat específicament per llegir el format generat per `git format-patch`.

### 1. Exportar els patches
Des de la branca on tens la Pull Request, exporta tots els commits a fitxers `.patch`:
```bash
git format-patch primer_commit_PR~1..HEAD -o patches/nom-carpeta/
```
*Això crearà un fitxer numerat per cada commit dins la carpeta indicada.*
### 2. Preparar la branca de destí
Canvia al directori del projecte de destí i crea (o mou-te a) la branca on vols aplicar els canvis:
```bash
git checkout -b rolling
```
### 3. Aplicar els patches
```bash
git am patches/nom-carpeta/*.patch
```

### Gestió de [[./202510211931 Resolució de conflictes en package-lock|conflictes]] en `git am`
Si el procés falla perquè el codi base ha canviat massa:

1.  **Aplicar manualment el patch conflictiu:**
    ```bash
    git apply patches/nom-carpeta/XXXX-fitxer-que-falla.patch --reject
    ```
2.  **Resoldre diferències:** Git crearà fitxers `.rej` amb els fragments que no ha pogut col·locar automàticament. Aplica'ls a mà i **esborra els fitxers `.rej`**.
3.  **Afegir canvis:** `git add --patch [fitxers_modificats]`
4.  **Continuar el procés:** `git am --resolved`
    *(Per cancel·lar: `git am --abort`)*

---

## Mètode 2: Fent servir `rebase --onto`
Aquest mètode és una alternativa moderna que no genera fitxers externs, sinó que "reescriu" els commits directament d'una branca a una altra dins del mateix repositori.

> [!WARNING] **Atenció al [[./202604101844 Estats dels fitxers a Git|Working Directory]]**
> No pots fer un rebase amb canvis pendents. Si en tens, fes un [[./202602172132 git stash|git stash]] abans de començar i un `git stash pop` en acabar.

### Passos a seguir:
1.  **Crear branca de treball:** `git checkout -b rolling`
2.  **Crear branca temporal:** Crea una referència al punt "base": `git checkout -b tmp_prXXXX`
3.  **Apuntar la branca destí al final de la PR:**
    ```bash
    git branch rolling -f sha_ultim_commit
    ```
4.  **Executar el Rebase Estratègic:**
    ```bash
    git rebase --onto tmp_prXXXX sha_primer_commit~1 rolling
    ```
    *Això "talla" els commits de la PR i els "enganxa" sobre la branca temporal.*
5.  **Neteja:** `git branch -d tmp_prXXXX`

## Documentació Relacionada

* [Git am Documentation](https://git-scm.com/docs/git-am)
* [How to cherry-pick a range of commits (StackOverflow)](http://stackoverflow.com/questions/1994463/how-to-cherry-pick-a-range-of-commits-and-merge-into-another-branch)