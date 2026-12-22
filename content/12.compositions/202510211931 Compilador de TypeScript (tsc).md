---
tags:
  - domini/informatica/desenvolupament/compilacio
  - domini/informatica/programacio/llenguatges/typescript/eines/compilacio
share:
  - "true"
title: Compilador de TypeScript (tsc)
permalink: 12.compositions/202510211931-TypeScript-·-TypeScript-transcompiler
---
## TypeScript transcompiler
The TypeScript transcompiler can be used on the command line by running the `tsc` command:
```bash
tsc
```
This will create an equivalent **.js** file in the same directory as well as surface any errors found by the TypeScript transcompiler.

El resultat d'aquest tsx és un fitxer js, aquest el pots fer correr [[202510211931 NODE · Run javascript file|NODE_Run javascript file]]

## Indicar quin fitxer verificar
```bash
tsc fileName.ts
```
## Que es un Transpiler [^1]
A **source-to-source translator**, **source-to-source compiler** (**S2S compiler**), **transcompiler**, or **transpiler**[[1130.v2.README|1130.v2.README]](https://en.wikipedia.org/wiki/Source-to-source_compiler#cite_note-ARC_1988_Transpiler-1)[[2|2]](https://en.wikipedia.org/wiki/Source-to-source_compiler#cite_note-Pountain_1989-2)[[3|3]](https://en.wikipedia.org/wiki/Source-to-source_compiler#cite_note-Sector7_1993_Transpiler-3) is a type of [translator](https://en.wikipedia.org/wiki/Translator_(computing) "Translator (computing)") that takes the [source code](https://en.wikipedia.org/wiki/Source_code "Source code") of a program written in a [programming language](https://en.wikipedia.org/wiki/Programming_language "Programming language") as its input and produces an equivalent source code in the same or a different programming language. A source-to-source translator converts between programming languages that operate at approximately the same level of [abstraction](https://en.wikipedia.org/wiki/Abstraction_(computer_science) "Abstraction (computer science)"), while a traditional [compiler](https://en.wikipedia.org/wiki/Compiler "Compiler") translates from a [higher level programming language](https://en.wikipedia.org/wiki/High-level_programming_language "High-level programming language") to a [lower level programming language](https://en.wikipedia.org/wiki/Low-level_programming_language "Low-level programming language"). For example, a source-to-source translator may perform a translation of a program from [Python](https://en.wikipedia.org/wiki/Python_(programming_language) "Python (programming language)") to [JavaScript](https://en.wikipedia.org/wiki/JavaScript_(programming_language) "JavaScript (programming language)"), while a traditional compiler translates from a language like [C](https://en.wikipedia.org/wiki/C_(programming_language) "C (programming language)") to [assembly](https://en.wikipedia.org/wiki/Assembly_language "Assembly language") or [Java](https://en.wikipedia.org/wiki/Java_(programming_language) "Java (programming language)") to [bytecode](https://en.wikipedia.org/wiki/Java_bytecode "Java bytecode").[[4|4]](https://en.wikipedia.org/wiki/Source-to-source_compiler#cite_note-Devopedia_Transpiler-4) An [automatic parallelizing](https://en.wikipedia.org/wiki/Automatic_parallelizing "Automatic parallelizing") compiler will frequently take in a high level language program as an input and then transform the code and annotate it with parallel code annotations (e.g., [OpenMP](https://en.wikipedia.org/wiki/OpenMP "OpenMP")) or language constructs (e.g. [Fortran](https://en.wikipedia.org/wiki/Fortran "Fortran")'s `forall` statements).[[2|2]](https://en.wikipedia.org/wiki/Source-to-source_compiler#cite_note-Pountain_1989-2)[[5|5]](https://en.wikipedia.org/wiki/Source-to-source_compiler#cite_note-Compiler_Types-5)

Another purpose of source-to-source-compiling is translating legacy code to use the next version of the underlying programming language or an API that breaks backward compatibility. It will perform automatic [code refactoring](https://en.wikipedia.org/wiki/Code_refactoring "Code refactoring") which is useful when the programs to refactor are outside the control of the original implementer (for example, converting programs from Python 2 to Python 3, or converting programs from an old API to the new API) or when the size of the program makes it impractical or time-consuming to refactor it by hand.

[^1]: https://en.wikipedia.org/wiki/Source-to-source_compiler
