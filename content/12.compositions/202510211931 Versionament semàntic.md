---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/versions/semver
title: Versionament semàntic
permalink: 12.compositions/202510211931-Git-·-Versionament-Semàntic
---
# Versionat Semàntic (SemVer)
El **Versionat Semàntic** és un estàndard industrial per definir el número de versió del programari segons la naturalesa dels canvis introduïts. L'objectiu és oferir un llenguatge comú entre desenvolupadors i consumidors per entendre el risc d'una actualització.

L'estructura segueix sempre el format: **`MAJOR.MINOR.PATCH`** (Exemple: `2.4.1`)

---
## Tipus de Versions

| Tipus | Quan s'incrementa? | Compatibilitat |
| :--- | :--- | :--- |
| **MAJOR** | Quan fas canvis dràstics que trenquen l'API. | **No compatible** (Breaking changes). |
| **MINOR** | Quan afegeixes funcionalitats noves o marques codi com *deprecated*. | **Compatible** cap enrere. |
| **PATCH** | Quan soluciones bugs o errors menors sense afegir funcions. | **Compatible** cap enrere. |

---

## Com es marquen i què signifiquen?

Cada vegada que es crea un **[[./202510211931 Etiquetes de Git|tag]]**, s'ha de decidir quin número incrementar basant-se en el codi enviat:
- **De la 2.3.3 a la 2.3.4 (PATCH):** Pots actualitzar sense por. S'han corregit errors però el codi funciona igual.
- **De la 2.3.3 a la 2.4.0 (MINOR):** Pots actualitzar amb seguretat. Hi ha coses noves, però res del que ja tenies hauria de deixar de funcionar.
- **De la 2.3.3 a la 3.0.0 (MAJOR):** **Compte!** L'actualització pot trencar el teu projecte. Cal revisar la documentació de canvis (*migration guide*), ja que l'[[../11.atoms/202604101844 Introducció a l’arquitectura de Git|arquitectura]] o les funcions han canviat.

---

## Identificadors d'Estabilitat (Suffixes)
Quan una versió encara no és final, s'afegeixen sufixos per indicar-ne l'estat. Aquests segueixen una jerarquia de "menys a més estable":

1.  **alpha**: Versió molt prematura, possiblement inestable i incompleta.
2.  **beta**: Versió més avançada, s'està verificant i buscant bugs.
3.  **rc** (*Release Candidate*): Versió que es considera llesta per publicar a menys que aparegui un error crític d'última hora.

> [!IMPORTANT] **Regla de Precedència**
> Al contrari del que es podria pensar, **no es consideren iguals**. Una versió amb sufix és sempre "menor" que la versió final:
> `2.0.0-alpha` < `2.0.0-beta` < `2.0.0-rc1` < **`2.0.0`** (Versió estable)

### Exemple de cicle de vida:
Imagina que vols llançar la versió `2.0.0`:
* Comences amb `2.0.0-alpha.1`.
* Passes a `2.0.0-beta.1` quan les funcions estan tancades.
* Publiques `2.0.0-rc.1` per a tests finals.
* Finalment, publiques la `2.0.0` oficial.

---

## Casos Especials

### dev-master / main
Aquest identificador (molt comú en gestors com Composer) apunta sempre a l'última revisió enviada al repositori (`HEAD`). 
* **Riscos:** Estàs al dia de tot, però és extremadament perillós per a producció perquè pots rebre canvis que trenquin el codi en qualsevol moment sense avís previ.

### Versió Zero (`0.x.y`)
Quan un projecte està en fase `0.y.z`, es considera que l'API és inestable. En aquest cas, SemVer permet que qualsevol canvi (fins i tot un *patch*) pugui trencar la compatibilitat, ja que el producte encara no s'ha declarat oficialment estable.

---

## Documentació Relacionada
- [SemVer.org (Lloc oficial)](https://semver.org/lang/ca/)
- [[./202510211931 Etiquetes de Git|Etiquetes de Git]] (Per saber com aplicar aquestes versions)