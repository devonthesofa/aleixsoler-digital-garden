---
tags:
  - domini/informatica/programacio/llenguatges/typescript/tipus/utilitats
share:
  - "true"
title: Tipus d’utilitat Parameters
permalink: 11.atoms/202512220906-TypeScript-·-Parameters
---

Aquesta utilitat retorna un tuple amb els tipus dels arguments d'una funció.

### Exemple amb `Parameters`
```typescript
function multiply(a: number, b: number): number {
    return a * b;
}
```
Podem utilitzar Parameters per obtenir els tipus dels seus arguments:

```typescript
type MultiplyArgs = Parameters<typeof multiply>; // [number, number]
```
