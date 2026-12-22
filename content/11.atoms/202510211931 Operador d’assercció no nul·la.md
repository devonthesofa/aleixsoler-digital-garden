---
tags:
  - domini/informatica/programacio/llenguatges/typescript/tipus
share:
  - "true"
title: Operador d’assercció no nul·la
permalink: 11.atoms/202510211931-TypeScript-·-Non-null-assertion-operator
---
## non-null assertion operator
In TypeScript, the `!` operator is known as the non-null assertion operator. It is used to tell the TypeScript compiler that a certain expression is not null or undefined, even if the compiler cannot infer that itself.
 
In the context of the given code:

```typescript
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

Here, `document.getElementById('root')!` uses the non-null assertion operator. The `document.getElementById('root')` method returns an `HTMLElement | null` because there is a possibility that there might not be an element with the ID `root` in the DOM. By appending `!` after `document.getElementById('root')`, you are asserting to the TypeScript compiler that you are sure that `document.getElementById('root')` will not return `null`, thus allowing you to avoid TypeScript errors related to potential `null` values.

Without the non-null assertion, TypeScript would give an error indicating that `document.getElementById('root')` might be `null`, and you would have to handle that case explicitly.

### But what if return null?
If `document.getElementById('root')` returns `null` and you use the non-null assertion operator (`!`), the code will still compile, but it will throw a runtime error when trying to use the `null` value as if it were a valid `HTMLElement`. Specifically, `ReactDOM.createRoot(null)` will cause an error because `createRoot` expects an `HTMLElement` and cannot handle `null`.

Here’s what happens step-by-step:
1. **TypeScript Compilation**: The non-null assertion (`!`) tells TypeScript to treat the result of `document.getElementById('root')` as if it is not `null`. This prevents TypeScript from issuing a type error during compilation.
2. **Runtime Execution**:
    - If `document.getElementById('root')` returns an `HTMLElement`, everything works as expected, and the React application renders into that element.
    - If `document.getElementById('root')` returns `null`, the code will attempt to call `ReactDOM.createRoot(null)`, which will cause a runtime error.