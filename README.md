# LearningPlaywright

A chapter-based learning repository for JavaScript fundamentals, QA practices, and browser automation. It combines small runnable examples, practice exercises, reference notes, prompt-engineering materials, and a sample Selenium/TestNG framework.

> Lessons are standalone exercises rather than one application. Work through the numbered chapters in order, and run examples individually.

## Table of Contents

- [Roadmap](#roadmap)
- [Chapter Summary](#chapter-summary)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Chapter 00: Prompt Engineering and QA](#chapter-00-prompt-engineering-and-qa)
- [Chapter 01: JavaScript Basics](#chapter-01-javascript-basics)
- [Chapter 02: Keywords and Identifiers](#chapter-02-keywords-and-identifiers)
- [Chapter 03: Literals](#chapter-03-literals)
- [Chapter 04: Operators](#chapter-04-operators)
- [Chapter 05: Increment, Decrement, and Nullish Coalescing](#chapter-05-increment-decrement-and-nullish-coalescing)
- [Chapter 06: Conditional Statements](#chapter-06-conditional-statements)
- [Chapter 07: switch](#chapter-07-switch)
- [Chapter 08: User Input](#chapter-08-user-input)
- [Chapter 09: for Loops](#chapter-09-for-loops)
- [Chapter 10: while Loops](#chapter-10-while-loops)
- [Chapter 11: do...while and Nested Loops](#chapter-11-dowhile-and-nested-loops)
- [Chapter 12: Arrays](#chapter-12-arrays)
- [Chapter 13: Functions](#chapter-13-functions)
- [Chapter 14: var, let, const, Hoisting, and TDZ](#chapter-14-var-let-const-hoisting-and-tdz)
- [Chapter 15: Closures](#chapter-15-closures)
- [Chapter 16: Strings](#chapter-16-strings)
- [Chapter 17: Objects](#chapter-17-objects)
- [Chapter 18: Multidimensional Arrays and Patterns](#chapter-18-multidimensional-arrays-and-patterns)
- [Chapter 19: Callbacks](#chapter-19-callbacks)
- [Chapter 20: Promises](#chapter-20-promises)
- [Chapter 21: Async and Await](#chapter-21-async-and-await)
- [Chapter 22: Export and Import](#chapter-22-export-and-import)
- [Chapter 23: Classes and Objects](#chapter-23-classes-and-objects)
- [Chapter 24: Playwright](#chapter-24-playwright)
- [Chapter 25: Constructors, Fields, and Static Members](#chapter-25-constructors-fields-and-static-members)
- [Chapter 26: Encapsulation](#chapter-26-encapsulation)
- [Chapter 27: Inheritance](#chapter-27-inheritance)
- [Additional Learning Notes](#additional-learning-notes)
- [Selenium Framework](#selenium-framework)

---

## Roadmap

```mermaid
flowchart TD
    C00["00 Prompt Engineering and QA"] --> C01["01 JavaScript Basics"]
    C01 --> C02["02 Keywords and Identifiers"]
    C02 --> C03["03 Literals"]
    C03 --> C04["04 Operators"]
    C04 --> C05["05 Increment, Decrement, and Nullish"]
    C05 --> C06["06 Conditional Statements"]
    C06 --> C07["07 switch"]
    C07 --> C08["08 User Input"]
    C08 --> C09["09 for Loops"]
    C09 --> C10["10 while Loops"]
    C10 --> C11["11 do...while and Nested Loops"]
    C11 --> C12["12 Arrays"]
    C12 --> C13["13 Functions"]
    C13 --> C14["14 Scope, Hoisting, and TDZ"]
    C14 --> C15["15 Closures"]
    C15 --> C16["16 Strings"]
    C16 --> C17["17 Objects"]
    C17 --> C18["18 Multidimensional Arrays and Patterns"]
    C18 --> C19["19 Callbacks"]
    C19 --> C20["20 Promises"]
    C20 --> C21["21 Async and Await"]
    C21 --> C22["22 Export and Import"]
    C22 --> C23["23 Classes and Objects"]
    C23 --> C24["24 Playwright"]
    C24 --> C25["25 Constructors and Static Members"]
    C25 --> C26["26 Encapsulation"]
    C26 --> C27["27 Inheritance"]
```

## Chapter Summary

| # | Chapter | Folder | Topics |
|---:|---|---|---|
| 00 | Prompt Engineering and QA | [`00_chapter_Prompt_Engg/`](00_chapter_Prompt_Engg/) | RICE-POT prompts, anti-hallucination guidance, QA plans, LLM references, and a Selenium example |
| 01 | JavaScript Basics | [`01_chapter_JS_Basics/`](01_chapter_JS_Basics/) | First programs, arithmetic, strings, and the DOM |
| 02 | Keywords and Identifiers | [`02_chapter_JS_keyword_Identifiers/`](02_chapter_JS_keyword_Identifiers/) | JavaScript engine basics, `var`/`let`/`const`, identifiers, naming, and comments |
| 03 | Literals | [`03_chapter_JS_Literals/`](03_chapter_JS_Literals/) | Number and other values, `null`, `undefined`, `BigInt`, `Infinity`, and `NaN` |
| 04 | Operators | [`04_chapter_JS_Operators/`](04_chapter_JS_Operators/) | Assignment, arithmetic, comparison, logical, string, `typeof`, and ternary operators |
| 05 | Increment, Decrement, and Nullish Coalescing | [`05_chapter_JS_Incre_Decre_Op/`](05_chapter_JS_Incre_Decre_Op/) | Prefix/postfix `++` and `--`, `??`, and exercises |
| 06 | Conditional Statements | [`06_chapter_Conditonal_Statement/`](06_chapter_Conditonal_Statement/) | `if`, `else`, nested conditions, and `else if` |
| 07 | switch | [`07_chapter_switch/`](07_chapter_switch/) | `switch`, cases, `break`, grouped cases, and exercises |
| 08 | User Input | [`08_chapter_UserInput/`](08_chapter_UserInput/) | Browser prompts, Node.js `readline`, `prompt-sync`, and standard input |
| 09 | for Loops | [`09_chapter_loops/`](09_chapter_loops/) | Loop initialization, conditions, updates, and practice questions |
| 10 | while Loops | [`10_chapter_loops_While/`](10_chapter_loops_While/) | `while`, loop conditions, and `break` |
| 11 | do...while and Nested Loops | [`11_chapter_loops_DoWhile/`](11_chapter_loops_DoWhile/) | `do...while` behavior and nested loops |
| 12 | Arrays | [`12_chapter_Arrays/`](12_chapter_Arrays/) | Creation, access, mutation, searching, iteration, transforms, sorting, slicing, copying, and destructuring |
| 13 | Functions | [`13_chapter_Functions/`](13_chapter_Functions/) | Declarations, expressions, parameters, return values, arrow functions, IIFEs, and spread |
| 14 | Scope, Hoisting, and TDZ | [`14_chapter_Var_Let_Const_Hoisting_TDZ/`](14_chapter_Var_Let_Const_Hoisting_TDZ/) | `var`, `let`, `const`, scope, hoisting, and the temporal dead zone |
| 15 | Closures | [`15_chapter_Function_closure/`](15_chapter_Function_closure/) | Inner functions retaining access to their outer scope |
| 16 | Strings | [`16_chapter_JS_String/`](16_chapter_JS_String/) | String creation and conversion, indexing, `at()`, and search methods |
| 17 | Objects | [`17_chapter_JS_Objects/`](17_chapter_JS_Objects/) | Properties, nested objects, references, and shallow/deep copying |
| 18 | Multidimensional Arrays and Patterns | [`18_chapter_MultiDimensional_Array/`](18_chapter_MultiDimensional_Array/) | 2D arrays, nested iteration, row operations, and console patterns |
| 19 | Callbacks | [`19_chapter_Callback_Function/`](19_chapter_Callback_Function/) | Callback functions, synchronous and asynchronous callbacks, return values, and callback nesting |
| 20 | Promises | [`20_chapter_Promise/`](20_chapter_Promise/) | Promise creation, fulfillment/rejection, `finally`, chaining, `Promise.all`, `allSettled`, and `race` |
| 21 | Async and Await | [`21_chapter_Async_Await/`](21_chapter_Async_Await/) | `async`/`await`, error handling, sequential and parallel work, retry examples, and Playwright test snippets |
| 22 | Export and Import | [`22_chapter_Export_Import/`](22_chapter_Export_Import/) | Named exports and imports, aliases, default exports, and shared utility/logger modules |
| 23 | Classes and Objects | [`23_chpater_Class_Objects/`](23_chpater_Class_Objects/) | Class declarations, constructors, instance properties, methods, and creating objects with `new` |
| 24 | Playwright | [`24_chapter_Playwright/`](24_chapter_Playwright/) | A standalone Playwright Test project with a config, sample browser tests, and Chromium/Firefox/WebKit projects |
| 25 | Constructors, Fields, and Static Members | [`25_chapter_constructor/`](25_chapter_constructor/) | Constructors, public and private fields, static members, and applying classes to test automation |
| 26 | Encapsulation | [`26_chapter_OOPs_Encapsulation/`](26_chapter_OOPs_Encapsulation/) | Private fields, getters/setters, guarded updates, and object encapsulation |
| 27 | Inheritance | [`27_chapter_OOPs_Inheritance/`](27_chapter_OOPs_Inheritance/) | Single inheritance, `extends`, `super`, overriding methods, and inheritance in QA examples |

## Project Structure

```text
LearningPlaywright/
├── 00_Learning/                         # Standalone learning and reference notes
├── 00_chapter_Prompt_Engg/
│   ├── LLM_Basics/                      # LLM and AI reference material
│   └── Selenium_Framwork/               # Maven, Selenium, and TestNG example
├── 01_chapter_JS_Basics/
├── 02_chapter_JS_keyword_Identifiers/
├── 03_chapter_JS_Literals/
├── 04_chapter_JS_Operators/
├── 05_chapter_JS_Incre_Decre_Op/
├── 06_chapter_Conditonal_Statement/
├── 07_chapter_switch/
├── 08_chapter_UserInput/
├── 09_chapter_loops/
├── 10_chapter_loops_While/
├── 11_chapter_loops_DoWhile/
├── 12_chapter_Arrays/
├── 13_chapter_Functions/
├── 14_chapter_Var_Let_Const_Hoisting_TDZ/
├── 15_chapter_Function_closure/
├── 16_chapter_JS_String/
├── 17_chapter_JS_Objects/
├── 18_chapter_MultiDimensional_Array/
├── 19_chapter_Callback_Function/
├── 20_chapter_Promise/
├── 21_chapter_Async_Await/
├── 22_chapter_Export_Import/
├── 23_chpater_Class_Objects/
├── 24_chapter_Playwright/
├── 25_chapter_constructor/
├── 26_chapter_OOPs_Encapsulation/
└── 27_chapter_OOPs_Inheritance/
```

Each numbered JavaScript folder contains lesson files and, in some chapters, practice exercises or reference images. Open a chapter folder to see its complete lesson list.

## Getting Started

### JavaScript lessons

Install [Node.js](https://nodejs.org/) (Node.js 18 or later is recommended), then run a lesson from the repository root:

```sh
node --version
node 01_chapter_JS_Basics/HelloWorld.js
node 12_chapter_Arrays/78_Array.js
```

Run one file at a time. Some lessons request input or read from standard input; follow the prompt or the comments in that file. `08_chapter_UserInput/61_Prompt_sync.js` uses the external `prompt-sync` package. Install it locally when you want to run that lesson:

```sh
npm install --no-save prompt-sync
node 08_chapter_UserInput/61_Prompt_sync.js
```

DOM examples use browser APIs such as `document` and need to run in a browser page, not directly in Node.js. Chapters 21 and 24 include Playwright examples; the runnable Playwright project and its dependencies are in `24_chapter_Playwright/`.

The export/import lessons use ES module syntax. Since the repository root does not currently declare `"type": "module"` in a `package.json`, configure Node.js for ES modules or run these examples from an ES-module project.

### Playwright project

Chapter 24 is a standalone Playwright Test project. Install its dependencies and browser binaries from the project directory:

```sh
cd 24_chapter_Playwright
npm ci
npx playwright install
npx playwright test
```

The sample tests navigate to `https://playwright.dev/`. The project config defines Chromium, Firefox, and WebKit runs. Chapter 21's Playwright snippets are learning examples; use the Chapter 24 project when running Playwright tests.

### Prompt engineering and QA material

Read the [RICE-POT prompt guide](00_chapter_Prompt_Engg/01_RICE_POT_Prompt.md) alongside the [anti-hallucination guidance](00_chapter_Prompt_Engg/03_Anti_Hallucinations.md). The chapter also includes reusable QA templates, test-plan examples, and LLM reference material.

## Chapter 00: Prompt Engineering and QA

The chapter combines prompt-writing guidance with practical QA and AI references:

- [RICE-POT full form](00_chapter_Prompt_Engg/00_RICE_POT_FullForm.md), [worked prompt](00_chapter_Prompt_Engg/01_RICE_POT_Prompt.md), and [problem statement](00_chapter_Prompt_Engg/02_Problem_Statement.md).
- [Anti-hallucination rules](00_chapter_Prompt_Engg/03_Anti_Hallucinations.md) and a [reusable QA template](00_chapter_Prompt_Engg/04_RICE_POT_Generic_QA_Template.md).
- Test plan prompt and example: [`Test Plan Prompt using RICEPOT template.md`](<00_chapter_Prompt_Engg/Test Plan Prompt using RICEPOT template.md>) and [`Test Plan using RICEPOT template.md`](<00_chapter_Prompt_Engg/Test Plan using RICEPOT template.md>).
- [LLM and AI glossary, model guides, infographics, and VWO test-plan resources](00_chapter_Prompt_Engg/LLM_Basics/).
- [Selenium framework](00_chapter_Prompt_Engg/Selenium_Framwork/) generated from the learning material; see [Selenium Framework](#selenium-framework) for setup.

## Chapter 01: JavaScript Basics

Start with [`HelloWorld.js`](01_chapter_JS_Basics/HelloWorld.js), then try [arithmetic examples](01_chapter_JS_Basics/Math.js) and [string output](01_chapter_JS_Basics/Text.js). The [DOM notes](01_chapter_JS_Basics/03_DOM_Basics.md) explain how JavaScript interacts with a browser page.

## Chapter 02: Keywords and Identifiers

Examples introduce the [JavaScript engine](02_chapter_JS_keyword_Identifiers/03_js_engine.js), [`var`, `let`, and `const`](02_chapter_JS_keyword_Identifiers/05_KW_IND.js), [identifier rules](02_chapter_JS_keyword_Identifiers/06_KW_IND_Rules.js), [naming conventions](02_chapter_JS_keyword_Identifiers/07_IND_Rules2.js), and [comments](02_chapter_JS_keyword_Identifiers/08_Comments.js). Additional exercises are in the same folder.

## Chapter 03: Literals

Explore [literal values](03_chapter_JS_Literals/10_Literal.js), [number forms](03_chapter_JS_Literals/15_Number.js), [`null` and `undefined`](03_chapter_JS_Literals/12_Null_Undefined.js), and special numeric values in [`17_Special.js`](03_chapter_JS_Literals/17_Special.js). The folder also contains practice files.

## Chapter 04: Operators

The lessons cover [assignment](04_chapter_JS_Operators/20_Assigment_Op.js), [arithmetic](04_chapter_JS_Operators/21_Arithematic_Op.js), [comparison](04_chapter_JS_Operators/22_Comparsion_Op.js), and [logical operators](04_chapter_JS_Operators/23_Logical_Op.js), followed by strings, ternaries, `typeof`, and interview-style questions. Use [`practice_operator.js`](04_chapter_JS_Operators/practice_operator.js) to try the operators together.

## Chapter 05: Increment, Decrement, and Nullish Coalescing

Work through [increment/decrement operators](05_chapter_JS_Incre_Decre_Op/38_ID_Op.js), [nullish coalescing](05_chapter_JS_Incre_Decre_Op/45_Nullish.js), and the chapter's [practice exercise](05_chapter_JS_Incre_Decre_Op/practice_Incre_Decre.js).

## Chapter 06: Conditional Statements

Examples progress from a basic [`if`](06_chapter_Conditonal_Statement/46_IF.js) through [nested `if`/`else`](06_chapter_Conditonal_Statement/47_IF_Else_Nested.js) and multiple branches. A [practice file](06_chapter_Conditonal_Statement/practice.js) is included.

## Chapter 07: switch

Learn the [`switch` statement](07_chapter_switch/50_switch.js), grouped cases, and related practice questions. The [practice file](07_chapter_switch/practice.js) compares ranges using `switch (true)`.

## Chapter 08: User Input

Compare browser prompts, Node.js [`readline`](08_chapter_UserInput/60_Node_UI.js), [`prompt-sync`](08_chapter_UserInput/61_Prompt_sync.js), and reading standard input with [`fs.readFileSync`](08_chapter_UserInput/62_FS_readFile.js).

## Chapter 09: for Loops

Start with [loop fundamentals](09_chapter_loops/63_Loop.js) and a [basic `for` loop](09_chapter_loops/64_For_loop.js), then use the chapter's exercises to practice loop conditions and updates.

## Chapter 10: while Loops

Examples introduce [`while`](10_chapter_loops_While/70.js) and use [`break`](10_chapter_loops_While/73_break.IQ.js) to exit a loop when a condition is met.

## Chapter 11: do...while and Nested Loops

Study [`do...while`](11_chapter_loops_DoWhile/74.js), compare loop behavior, and explore [nested loops](11_chapter_loops_DoWhile/76_Nested.js).

## Chapter 12: Arrays

The array lessons move from [array basics](12_chapter_Arrays/78_Array.js) and [creation](12_chapter_Arrays/82_Create.js) through [access and modification](12_chapter_Arrays/83_Access_Modify.js), [searching](12_chapter_Arrays/86_Searching.js), and [iteration](12_chapter_Arrays/88_Iterate.js). Later files cover [map and filter](12_chapter_Arrays/89_Arrays_Transform.js), [sorting](12_chapter_Arrays/90_Array_Sorting.js), [slicing](12_chapter_Arrays/93_Array_Slicing.js), copying, destructuring, and practice.

## Chapter 13: Functions

Learn to [define and call functions](13_chapter_Functions/101_Fn.js), use [parameters and return values](13_chapter_Functions/105_Type4_Fn.js), and compare [function and arrow syntax](13_chapter_Functions/108_Fn_Arrow.js). Additional examples cover template literals, IIFEs, spread arguments, and returning functions.

## Chapter 14: var, let, const, Hoisting, and TDZ

This chapter examines [hoisting](14_chapter_Var_Let_Const_Hoisting_TDZ/121_Var_Hoisting.js), block-scoped declarations, and the [temporal dead zone](14_chapter_Var_Let_Const_Hoisting_TDZ/124_Let_TDZ.js). Reference images and practice exercises are included in the chapter folder.

## Chapter 15: Closures

The [closure example](15_chapter_Function_closure/128_Closure.js) demonstrates an inner function retaining access to variables from its enclosing function.

## Chapter 16: Strings

Explore [string creation and conversion](16_chapter_JS_String/129_String.js), [length and character access](16_chapter_JS_String/130_String_Fn.js), and [searching/checking string contents](16_chapter_JS_String/131_String_Search.js). The folder also contains a string reference image.

## Chapter 17: Objects

Examples cover [object properties](17_chapter_JS_Objects/132_Objects.js), [copying objects](17_chapter_JS_Objects/133_Object_Copy.js), [nested objects and methods](17_chapter_JS_Objects/134.js), [call by value/reference](17_chapter_JS_Objects/138_Call_By_Ref_By_Value.js), and [shallow versus deep copies](17_chapter_JS_Objects/139_Shallow_Copy_Deep_Copy.js).

## Chapter 18: Multidimensional Arrays and Patterns

Start with [one- and two-dimensional array examples](18_chapter_MultiDimensional_Array/140_MDArrays.js), then explore a [2D array](18_chapter_MultiDimensional_Array/141_2D.js), a [table-style example](18_chapter_MultiDimensional_Array/142_REAL_Exmaple.js), row operations, and triangle/pyramid patterns. Try the [pyramid practice exercise](18_chapter_MultiDimensional_Array/practice.js) to practice nested loops, spaces, and star output.

## Chapter 19: Callbacks

Learn how to [pass a callback to a function](19_chapter_Callback_Function/147_Callback.js), compare [synchronous and asynchronous callbacks](19_chapter_Callback_Function/149_CB_Sync.js), and see how deeply nested callbacks can become difficult to follow in the [callback-hell example](19_chapter_Callback_Function/151_CallBackHell.js). The chapter also includes QA-oriented examples and a reference image.

## Chapter 20: Promises

Start with [creating and handling promises](20_chapter_Promise/155_Promise.js), then explore [`finally`](20_chapter_Promise/156_Promise_Finally.js), [promise chaining](20_chapter_Promise/157_Promise_Improve.js), and the promise combinators [`Promise.all`](20_chapter_Promise/158_Promise.All.js), [`Promise.allSettled`](20_chapter_Promise/159_Promise.Settle.js), and [`Promise.race`](20_chapter_Promise/160_Promise.race.js).

## Chapter 21: Async and Await

The examples introduce [`async` and `await`](21_chapter_Async_Await/162_Async_Await.js), handling rejected promises with [`try`, `catch`, and `finally`](21_chapter_Async_Await/163_AA.js), and sequential versus parallel execution. The chapter also contains retry/interview exercises and [Playwright test snippets](21_chapter_Async_Await/164_Playwright.spec.ts). Run Playwright tests through the separate [Chapter 24 project](24_chapter_Playwright/); its config currently discovers tests inside its own `tests/` folder.

## Chapter 22: Export and Import

Explore [named exports and imports](22_chapter_Export_Import/172_IE.js), [import aliases and utility modules](22_chapter_Export_Import/173.js), and [default/named logger exports](22_chapter_Export_Import/174_Logs.js). The folder contains the shared utility and logger modules used by these examples.

## Chapter 23: Classes and Objects

The [class example](23_chpater_Class_Objects/175_Class.js) introduces a `Person` class, private instance fields, a constructor, methods, and creating instances with `new`.

## Chapter 24: Playwright

This folder contains a standalone [Playwright Test package](24_chapter_Playwright/package.json), [Playwright configuration](24_chapter_Playwright/playwright.config.ts), and [sample tests](24_chapter_Playwright/tests/example.spec.ts). The sample checks the Playwright documentation page title and its Get started navigation.

## Chapter 25: Constructors, Fields, and Static Members

The lessons cover [constructors](25_chapter_constructor/176_Con.js), interview and practice examples, public/private fields, and [static class members](25_chapter_constructor/183_Static.js). Additional examples connect class design with QA and test automation.

## Chapter 26: Encapsulation

Explore [private fields and controlled access](26_chapter_OOPs_Encapsulation/188_Encapsulation.js), then see how [guarded setters](26_chapter_OOPs_Encapsulation/190_Bank.ecap.js) can enforce rules when changing an object's state. Reference images in the folder provide additional visual explanations.

## Chapter 27: Inheritance

The examples begin with [single inheritance](27_chapter_OOPs_Inheritance/01_Single_Inheritance/195_SI.js), then demonstrate extending a page object and calling parent behavior with [`super`](27_chapter_OOPs_Inheritance/01_Single_Inheritance/197_REAL.js). Later lessons cover method overriding and interview questions; inheritance reference images are included in the chapter folder.

## Additional Learning Notes

The [`00_Learning/`](00_Learning/) folder contains standalone references that supplement the numbered chapters:

| Note | Subject |
|---|---|
| [`any_vs_unknown_typescript.md`](00_Learning/any_vs_unknown_typescript.md) | `any` versus `unknown` in TypeScript |
| [`chatAt_vs_At_string.md`](00_Learning/chatAt_vs_At_string.md) | `charAt()` versus `at()` |
| [`rarely_needed_string_methods.md`](00_Learning/rarely_needed_string_methods.md) | Less common and legacy string methods |
| [`playwright_page_methods_await.md`](00_Learning/playwright_page_methods_await.md) | Which Playwright page calls return promises and need `await` |
| [`object_reference_copy_eli5.html`](00_Learning/object_reference_copy_eli5.html) | Visual explanation of object references and copies |
| [`Default vs Named Exports.pdf`](<00_Learning/Default vs Named Exports.pdf>) and [`default_vs_named_export_eli5.pdf`](00_Learning/default_vs_named_export_eli5.pdf) | Default and named exports |

## Selenium Framework

The Maven project in [`00_chapter_Prompt_Engg/Selenium_Framwork/`](00_chapter_Prompt_Engg/Selenium_Framwork/) contains a Selenium 4, TestNG, and Java 17 Salesforce login example.

Requirements: Java 17 or later, Maven, and Chrome, Edge, or Firefox. From the framework directory, configure credentials as environment variables and run the test suite. In PowerShell:

```powershell
$env:SALESFORCE_USERNAME = "<your Salesforce username>"
$env:SALESFORCE_PASSWORD = "<your Salesforce password>"
mvn test
```

The framework reads `BROWSER` and `SALESFORCE_LOGIN_URL` from `src/test/resources/config.properties`. Environment variables or Java system properties can override these settings. Keep credentials out of tracked files. The tests open the Salesforce login page and require a valid test account for the successful-login case.
