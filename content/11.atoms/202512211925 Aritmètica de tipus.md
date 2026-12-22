---
tags:
  - domini/informatica/programacio/llenguatges/typescript/avancat
  - domini/informatica/programacio/llenguatges/typescript/tipus/aritmetica
share:
  - "true"
title: Aritmètica de tipus
permalink: 11.atoms/202512211925-TypeScript-·-Aritmètica-de-tipus
---

Un cop un nombre està representat com la longitud d’una tupla, es poden definir operacions aritmètiques mitjançant composició de tuples.

Incrementar un nombre consisteix a:
1. Construir una tupla de longitud N
2. Afegir-hi un element
3. Llegir la nova longitud

```typescript
type AsNumber<T> = T extends number ? T : never;

type Increment<N extends number> =
  AsNumber<[...ReserveTupleSpace<N>, unknown]["length"]>;
```

Així, `Increment<3>` resol a `4`.
## Per què pot ser útil
- Aritmètica completament estàtica
	- _Els càlculs es resolen abans d’executar el codi._
- Reducció d’errors lògics
	- _El compilador evita combinacions numèriques incorrectes._
- APIs que guien el desenvolupador
	- _Els tipus indiquen què és vàlid i què no mentre escrius codi.
- Composabilitat
	- _A partir d’aquí es poden construir operacions més complexes._

## Contextos d’ús habituals
- Definició de tipus utilitaris (Increment, Add, etc.)
	- _Reutilitzables en múltiples parts del codi._
- Llibreries de validació estàtica
	- Asseguren [[../12.compositions/202510211931 Covariància, contravariància, bivariància i invariància#Invariant|invariants]] sense necessitat de tests en runtime.
- Configuracions derivades
	- _Càlculs basats en valors definits només en tipus._
- Sistemes amb [[../12.compositions/202510211931 Covariància, contravariància, bivariància i invariància#Invariant|invariants]] forts
	- _On certs valors no poden ser incorrectes sota cap circumstància._