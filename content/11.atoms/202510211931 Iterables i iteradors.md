---
tags:
  - domini/informatica/programacio/llenguatges/typescript/fonaments
share:
  - "true"
title: Iterables i iteradors
permalink: 11.atoms/202510211931-TypeScript-·-Iterables-i-iteradors
---

Els objectes iterables són els que es poden iterar amb el `for..of`. Aquests han d'implementar la funció `Symbol.iterator`, per exemple els arrays en JavaScript són built-in iterables, exemple:
```typescript
const a = [1,2,3,4];
const it: Iterator<number> = a[Symbol.iterator]();
while (true) {
   let next = it.next()
   if (!next.done) {
       console.log(next.value)
   } else {
      break;
   }
}
```
Si fas un console log de a, pots veure el prototype, i veuràs la funció Symbol.iterator

Aquest iterador fa possible iterar l'iterable, un exemple de com funcionaria la funció iterator seria algo com:
```typescript
function naturalNumbers() {
  let n = 0;
  return {
    next: function() {
      n += 1;
      return {value:n, done:false};
    }
  };
}

const iterable = naturalNumbers();
iterable.next().value; // 1
iterable.next().value; // 2
iterable.next().value; // 3
iterable.next().value; // 4
```

