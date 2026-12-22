---
share:
  - "true"
tags:
  - domini/informatica/desenvolupament/git/avancat
  - domini/informatica/desenvolupament/git/fluxos/trunk-based-development
title: Trunk Based Development a escala
permalink: 12.compositions/202604090956-Git-·-Tècniques-Avançades-per-a-TBD-a-Escala
---
# Tècniques Avançades per a TBD a Escala
Implementar [[./202604090956 Trunk Based Development|TBD]] en un projecte petit és senzill; fer-ho en un sistema complex amb centenars de desenvolupadors requereix mecanismes que permetin treballar en paral·lel sense trencar la línia principal.

---
## 1. Feature Flags: El desacoblament real
Els **Feature Flags** (o *feature toggles*) són el cor del TBD. Permeten que el codi s'integri al *trunk* sense estar actiu per a l'usuari final, resolent el dilema de com fer entregues contínues de funcionalitats que triguen setmanes a programar-se.
### Estratègies d'implementació:
* **Estàtiques:** Simples condicionals en fitxers de [[./202604101844 Configuració inicial de Git|configuració]] o variables d'entorn.
* **Dinàmiques:** Sistemes com *LaunchDarkly* o *Unleash* que permeten activar/desactivar funcionalitats en temps d'execució segons l'usuari, la regió o el percentatge de trànsit, sense reiniciar l'aplicació.

> [!TIP] **Bones pràctiques**
> 1. **Nomenclatura clara:** `feat_nou_checkout_v2` en lloc de `test_123`.
> 2. **Gestió del deute:** Un flag té data de caducitat. Si la funcionalitat ja és estable, elimina el condicional o acabaràs amb un "codi espagueti".
> 3. **Testing de permutacions:** La CI ha de provar el codi amb el flag tant en `ON` com en `OFF`.

---
## 2. [[./202602172132 Conceptes bàsics de les branques de Git|Branch]] by Abstraction
Quan el canvi no és una funcionalitat visual sinó una **refactorització arquitectònica profunda** (com canviar l'ORM o el motor de cerca), els flags no són suficients. Aquí entra el patró **Branch by Abstraction**.
### El procés en 5 fases:
1.  **Capa d'Abstracció:** Creem una interfície que encapsula la funcionalitat vella.
2.  **Redirecció:** Tot el codi passa a cridar la interfície (que per sota encara usa el sistema vell).
3.  **Nova Implementació:** Desenvolupem el nou sistema en el *trunk*, implementant la mateixa interfície de manera incremental.
4.  **Commutació:** Via Feature Flag, desviem el trànsit cap a la nova implementació (pot ser gradual, tipus *Canary Release*).
5.  **Neteja:** Un cop validat, eliminem el codi vell i la capa d'abstracció sobrant.

---
## 3. [[./202510211931 git merge i git mergetool|Merge]] Queues (Cues de Fusió)
En equips massius, apareix un problema físic: el temps que triga la CI a validar un [[./202604091952 Traçabilitat de commits i pull requests|PR]] és superior a la freqüència amb què els desenvolupadors volen fer *merge*. Això crea col·lisions constants.

Les **Merge Queues** (com *Mergify* o les eines natives de [[./202604101844 GitHub i el seu flux de treball|GitHub]]/GitLab) actuen com un semàfor intel·ligent:

| Benefici              | Mecanisme Tècnic                                                          |
| :-------------------- | :------------------------------------------------------------------------ |
| **Estabilitat**       | Prova el codi contra la versió *actual* del trunk just abans de la fusió. |
| **Batching**          | Agrupa diversos PRs en un sol lot per optimitzar temps de CI.             |
| **Ordre Predictible** | Evita que un PR "passi davant" d'un altre i trenqui la coherència lògica. |
