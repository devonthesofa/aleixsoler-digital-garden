---
tags:
  - domini_informatica_programacio_llenguatges_typescript_tipus
share:
  - "true"
title: TypeScript · Assegurar tipatge
---

Si és el tipatge que vols fer cast retornes el valor, altrament retornes `never`
```typescript
type AsNumber<T> = T extends number ? T : never;
```
