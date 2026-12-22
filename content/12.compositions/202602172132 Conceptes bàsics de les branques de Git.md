---
obsidian-note-status: []
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/branques
  - domini/informatica/desenvolupament/git/fluxos
title: Conceptes bàsics de les branques de Git
permalink: 12.compositions/202602172132-Git-·-Conceptes-Bàsics-de-Branca
---
# Fonaments del Control de Versions: El "Trunk"

La gènesi de qualsevol sistema de [[../11.atoms/202604101844 Conceptes bàsics de control de versions|control de versions (VCS)]] resideix en la seva capacitat per gestionar línies de desenvolupament paral·leles de manera eficient. L'eix sobre el qual giren aquestes línies és el **Trunk**.

---

## 1. La Naturalesa del Trunk: Origen i Evolució
El concepte de **trunk** (tronc) representa la línia principal de desenvolupament. Tot i que avui ho veiem com una abstracció, el seu origen és purament estructural.

### L'era de Subversion (SVN)
Històricament, en sistemes centralitzats com SVN, el repositori es dividia físicament en tres directoris:
* `trunk/`: On residia el codi més actualitzat i estable.
* `branches/`: On es ramificaven les funcionalitats experimentals.
* `tags/`: Instantànies immutables per a versions oficials.

### El canvi de paradigma amb Git
Amb la transició als sistemes distribuïts, el trunk ha deixat de ser un directori físic per convertir-se en una **referència simbòlica** o punter. En Git, tècnicament qualsevol branca pot ser la principal, però el concepte de *trunk* es manté com la línia base on convergeix tot el treball.



---

## 2. De "Master" a "Main": Inclusivitat i Impacte
L'any 2020 va marcar un punt d'inflexió cultural en la tecnologia. Impulsada per la cerca d'un llenguatge més inclusiu, la indústria (liderada per [[./202604101844 GitHub i el seu flux de treball|GitHub]]) va substituir el terme `master` per `main`.

Aquest canvi, tot i semblar nominal, va tenir un **impacte considerable**:
* **Cost de migració:** Moltes organitzacions van dedicar fins a 30 dies de treball per actualitzar documentació i scripts.
* **Impacte tècnic:** Va requerir reconfigurar fitxers de `CODEOWNERS`, rutes de desplegament i canonades de CI/CD que depenien del nom de la branca per defecte.

---

## 3. Mecànica de Branques: SVN vs. Git
L'agilitat dels models actuals s'explica per com s'ha optimitzat la tecnologia de ramificació:

| Característica                                        | Subversion (SVN)                                | Git                                                                                                                                       |
| :---------------------------------------------------- | :---------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| **Model**                                             | Basat en fitxers ("còpia barata" de directori). | Basat en [[202604101844 Objectes i terminologia de Git|objectes]] (referència a un *[[202602102129 Commits i Conventional Commits|commit]]*) |
| **Pes**                                               | Operació pesada al client.                      | Operació instantània i lleugera.                                                                                                          |
| **Fusió ([[202510211931 git merge i git mergetool|Merge]])** | Requereix la propietat `svn:mergeinfo`.         | Utilitza un **Graf Acíclic Dirigit (DAG)**.                                                                                               |
| **Resolució**                                         | Sovint requereix intervenció manual complexa.   | Automatitzada gràcies a l'historial comú.                                                                                                 |

---

## 4. El Posicionament Estratègic del Trunk
El trunk no dicta per si sol com s'ha de treballar; és l'estratègia de l'equip la que defineix el seu rol. La diferència fonamental entre els models moderns recau en **on se situa el centre de gravetat**:

* **En [[./202604090956 Git Flow|GitFlow]]:** El centre d'integració diària és la branca `develop`. El trunk (`main`) queda reservat només per a la producció final.
* **En [[./202604090956 Trunk Based Development|Trunk-Based Development (TBD)]]:** El trunk (`main`) és l'únic centre d'integració real, eliminant capes intermèdies i accelerant el feedback. [^2]

> [!TIP] **En resum**
> La tria d'un model afecta directament el nombre de fusions necessàries, la vida útil de les branques i la velocitat de lliurament al client final.

---

[^1]: [The Evolution of Source Control: SVN, Git, and Bit](https://blog.bitsrc.io/the-evolution-of-source-control-svn-git-and-bit-5bc5bf608b36)
[^2]: [Trunk-based Development vs. Gitflow](https://mergify.com/blog/trunk-based-development-vs-gitflow-which-branching-model-actually-works)