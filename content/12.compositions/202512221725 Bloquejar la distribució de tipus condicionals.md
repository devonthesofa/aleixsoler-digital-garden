---
tags:
  - domini/informatica/programacio/llenguatges/typescript/avancat
  - domini/informatica/programacio/llenguatges/typescript/tipus/condicionals
share:
  - "true"
title: Bloquejar la distribució de tipus condicionals
permalink: 12.compositions/202512221725-TypeScript-·-Bloquejar-la-distribució-en-Conditional-Types
---
## Què és

És una tècnica que **impedeix que un `conditional type` es distribueixi automàticament sobre un `union`**.

Per defecte, TypeScript **distribueix sempre que el tipus de l’esquerra sigui “nu”**.
Bloquejar la distribució et permet **tractar el `union` com un tot**. s'esplica a [[./202512221725 Detecció de tipus unió|aquí]] i  [[./202512221725 Forçar la distribució de tipus condicionals|aquí]] en detall.
## Comportament per defecte
```typescript
type ToArray<T> = T extends any ? T[] : never;

type A = ToArray<string | number>;
// string[] | number[]
```
Això és distribució automàtica.
## Bloquejar la distribució
La tècnica consisteix a **embolcallar el tipus** (normalment en una tuple):

```typescript
type ToArray<T> = [T] extends [any] ? T[] : never;

type B = ToArray<string | number>;
// (string | number)[]
```
## Exemple pràctic
Suposem que volem comprovar si un tipus és assignable, **sense distribuir**:
```typescript
type IsAssignable<T, U> =
  [T] extends [U] ? true : false;
```

```typescript
type A = IsAssignable<string | number, string>; // false
type B = IsAssignable<string, string | number>; // true
```

Sense el bloqueig, el primer cas donaria resultats incorrectes.

## Regla mental

> **Si el tipus està nu → es distribueix**
> **Si el tipus està embolcallat → no es distribueix**

Embolcalls habituals:
* `[T]`
* `{ t: T }`
* `() => T`