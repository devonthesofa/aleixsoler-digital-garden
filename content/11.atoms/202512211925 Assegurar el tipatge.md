---
tags:
  - domini/informatica/programacio/llenguatges/typescript/tipus
share:
  - "true"
title: Assegurar el tipatge
permalink: 11.atoms/202512211925-TypeScript-·-Assegurar-tipatge
---

Si és el tipatge que vols fer cast retornes el valor, altrament retornes `never`
```typescript
type AsNumber<T> = T extends number ? T : never;
```
