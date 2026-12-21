---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/branques/fusio
  - domini/informatica/desenvolupament/git/comandes
  - domini/informatica/desenvolupament/git/conflictes
  - domini/informatica/desenvolupament/git/eines
title: Git · Merge i Mergetool
---
# Resolució de Conflictes amb `git mergetool`

Quan els marcadors de text (```<<<<<<<, =======, >>>>>>>```) no són suficients, Git permet llançar una **GUI (Interfície Gràfica)** per resoldre [[./202510211931 Git · Resolució de Conflictes en package-lock|conflictes]] de forma visual. Això permet veure les [[./202602172132 Git · Conceptes Bàsics de Branca|branques]] costat a costat i triar els canvis amb un clic.

---

## Comandaments Bàsics

### 1. Llançar l'eina de merge
Un cop Git t'avisa que hi ha conflictes, executa:
```bash
git mergetool
```
*Git obrirà l'eina configurada per defecte (o et preguntarà quina vols fer servir).*
### 2. Llistar eines disponibles
Per saber quins programes tens instal·lats al sistema que Git sap utilitzar:
```bash
git mergetool --tool-help
```

### 3. Utilitzar una eina específica puntualment
Si vols provar una eina concreta sense canviar la [[./202604101844 Git · Configuració i Inici|configuració]] global:
```bash
git mergetool --tool=meld
```

---

## Configuració de Meld (o altres)

Per no haver d'especificar l'eina cada vegada, la pots configurar al teu `.gitconfig`:

```bash
# Configura Meld com a eina per defecte
git config --global merge.tool meld

# Evita que et pregunti cada vegada si vols obrir el programa
git config --global mergetool.prompt false
```

> [!TIP] **Neteja de fitxers `.orig`**
> Per defecte, Git crea fitxers de seguretat amb l'extensió `.orig` després del merge. Si t'aturen, pots desactivar-ho amb:
> `git config --global mergetool.keepBackup false`

---

## Entendre la visualització (Les 4 finestres)

La majoria d'eines com **Meld**, **KDiff3** o **P4Merge** solen mostrar 3 o 4 panells:

| Nom                                                  | Contingut                                                             |
| :--------------------------------------------------- | :-------------------------------------------------------------------- |
| **LOCAL**                                            | La teva branca actual (on estàs fent el merge).                       |
| **[[202602102129 Git · Treball en Remot i Push|REMOTE]]** | La branca que està entrant (la que vols fusionar).                    |
| **BASE**                                             | L'ancestre comú (com estava el fitxer abans dels canvis de tots dos). |
| **MERGED**                                           | El resultat final (el que s'ha d'editar i desar).                     |

---

## Altres eines populars
- **VS Code:** `git config --global merge.tool code`
- **Meld:** Molt visual i lleuger (molt popular en Linux).

---

## Documentació i Referències
- [Git Mergetool Documentation](https://git-scm.com/docs/git-mergetool)
- [StackOverflow: Configurar Meld amb Git](https://stackoverflow.com/questions/34119866/setting-up-and-using-meld-as-your-git-difftool-and-mergetool)

