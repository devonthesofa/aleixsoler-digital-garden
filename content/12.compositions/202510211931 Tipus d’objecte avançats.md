---
tags:
  - domini/informatica/programacio/llenguatges/typescript/avancat
  - domini/informatica/programacio/llenguatges/typescript/tipus
share:
  - "true"
title: Tipus d’objecte avançats
permalink: 12.compositions/202510211931-TypeScript-·-Advanced-object-types
---
Ja hem vist com treballar amb [[./202510211931 Tipus personalitzats#Object Types|Tipus personalitzats#Object Types]] però en aquest cas tractarem amb més detall com tractar varies situacions diferents per assegurar que tot el codi està ben tipat, sense importar com  funciona el programa o com està estructurat.

> Els tipus hauries de fer sempre el codi més segur, sense imposar restriccions a com escrivim o organitzem el nostre codi

## Interfaces vs Types
Podem definir els nostres tipus de 2 maneres, tenim el `type` i la `interface`

La diferència més gran entre `interface` i `type` és que la interface només es pot utilitzar per tipar objectes, mentres que el `type` pot usarse en objects, primitives i altres.

Com que el `type` és més versatil i funcional que `interface`, et preguntes perquè fer servir `interface` aleshores? Doncs, a vegades no volem un tipus que pot fer qualsevol cosa, a vegades volem que els nostres tipus estiguin més constrained, d'aquesta manera assegurem escriure el codi de manera més consistent. Com que les `interface` només es poden usar per tipar objectes, és un match perfecte per escriure object-oriented programs perquè aquests necessiten molts objectes.
## Interfaces i Classes
Les `interface`s  són especialment bones per afegir tipus a `class`, com que `class` és una manera de treballar amb objectes, `interface` i `class` són molt bon match.

Amb typescript, definim els tipus d'una `class` de la seguent manera:
```typescript
interface Robot {
  identify: (id: number) => void;
}

class OneSeries implements Robot {
  identify(id: number) {
    console.log(`beep! I'm ${id.toFixed(2)}.`);
  }
}
```

`implements` i `interface` ens permet crear tipus que fan match amb `class`

També es poden definir **propietats nestejades**
```typescript
interface Robot {  
  about: {  
    general: {  
      id: number;  
      name: string;  
    };  
  };  
  getRobotId: () => string;  
}
class OneSeries implements Robot {  
  about;  
  
  constructor(props: { general: { id: number; name: string; } }) {  
    this.about = props;  
  }  
  
  getRobotId() {  
    return `ID: ${this.about.general.id}`;  
  }  
}
```
`about` és una propietat
## Extending Interfaces
```typescript
interface Shape {  
  color: string;  
}  
  
interface Square extends Shape {  
  sideLength: number;  
}  
  
const mySquare: Square = { sideLength: 10, color: 'blue' };
```
Using `extends` can help us organize our code by abstracting out common type members into their own interface, then copying them into more specific types.
## Index Signatures
When typing objects in TypeScript, sometimes it’s not possible to know the property names for an object, like when we get back information from an outside data source/API. While we may not know the exact property names at compile-time, we may know what the data will look like in general. In that case, it’s useful to write an object type that allows us to include a variable name for the property name. This feature is called _index signatures_.

Imagine we query a map API to get a list of latitudes where a solar eclipse can be viewed. The data might look like:

```typescript
{  
	'40.712776': true;
	'41.203323': true;
	'40.417286': false;
}
```

We know that all the property names will be strings, and all their values will be booleans, but we don’t know what the property names will be. To type this object, we can utilize an index signature to type this object. We could write this object’s type like this:

```typescript
interface SolarEclipse {  
	[latitude: string]: boolean;
}
```

In the `SolarEclipse` type, there’s an index signature used for defining a variable property name of each type member. The `[latitude: string]` syntax defines every property name within `SolarEclipse` as a `string` type with a value of type `boolean`. In the `[latitude: string]` syntax, the `latitude` name is purely for us, the developer, as a human-readable name that will show up in potential error messages later.


---

https://www.codecademy.com/courses/learn-typescript/lessons/typescript-advanced-object-types/exercises/introduction