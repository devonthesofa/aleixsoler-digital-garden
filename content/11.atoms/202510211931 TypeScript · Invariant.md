---
tags:
  - domini/informatica/programacio/llenguatges/typescript/avancat
  - domini/informatica/programacio/llenguatges/typescript/tipus/variancia
share:
  - "true"
title: TypeScript · Invariant
---

Si vols que  un tipus X no es pugui igualar a un altre de diferent, per exemple:

```typescript
declare let demand1: Demand<unknown>;
declare let demand2: Demand<string>;
declare let demand3: Demand<'Immediate 4% Pay Increase'>;
declare let demand4: Demand<'3 Days Paid Time Off Per Year'>;

type t1 = Expect<Equal<typeof demand1, { demand: unknown }>>
demand1 = demand1; // ✅
// @ts-expect-error
demand1 = demand2; 
// @ts-expect-error
demand1 = demand3;
// @ts-expect-error
demand1 = demand4;
```

Ho pots aconseguir de la següent manera:
```typescript
type Demand<T> = {
	demand: T extends T? T : ((a: T) => never);
}
```

Aquest aproach l'he extret de https://www.adventofts.com/events/2024/13.

Quan fem `T extends T` ens beneficiem de el que coneixem per [[./202510211931 TypeScript · Distribució condicional|304.30.TYPESCRIPT_Advanced_Distribució condicional]]

### Fer-lo invariant
Un enfocament millor és evitar qualsevol distribució del tipus mitjançant l'encapsulació. Aquí en tens una alternativa:

```typescript
type Invariant<T> = {
  _type: T;
};
```
Amb aquest tipus, qualsevol intent d'utilitzar un tipus no exacte (A | B) fallarà, perquè no es pot distribuir dins d'una estructura encapsulada. Per exemple:

```typescript
type A = Invariant<string | number>; 
// Això no distribueix "string" i "number", el tipus es manté intacte.
```
Aquest enfocament força l'invariància encapsulant el tipus i evitant l'ús del comportament per defecte de distribució.


---
[[../12.compositions/202510211931 TypeScript · Covariant, contravariant, bivariant i invariant|304.28.TYPESCRIPT_Advanced_Covariant, contravariant, bivariant i invariant]]
https://www.adventofts.com/events/2024/13