# LearningPlaywright

A hands-on learning repository for JavaScript fundamentals, browser automation, and QA practices. The material is organized into numbered chapters, with short code examples, practice files, and reference notes.

## Learning roadmap

| Folder | Topics |
| --- | --- |
| [`00_chapter_Prompt_Engg/`](00_chapter_Prompt_Engg/) | Prompt engineering with the RICE-POT framework, problem statements, anti-hallucination guidance, QA templates, and LLM references |
| [`01_chapter_JS_Basics/`](01_chapter_JS_Basics/) | Basic JavaScript examples and an introduction to the DOM |
| [`02_chapter_JS_keyword_Identifiers/`](02_chapter_JS_keyword_Identifiers/) | JavaScript engines, `var`/`let`/`const`, identifiers, naming rules, and comments |
| [`03_chapter_JS_Literals/`](03_chapter_JS_Literals/) | Values and literals, including numbers, strings, `null`, `undefined`, and special values |
| [`04_chapter_JS_Operators/`](04_chapter_JS_Operators/) | Assignment, arithmetic, comparison, logical, string, `typeof`, and ternary operators |
| [`05_chapter_JS_Incre_Decre_Op/`](05_chapter_JS_Incre_Decre_Op/) | Increment/decrement operators, nullish coalescing, and practice exercises |
| [`06_chapter_Conditonal_Statement/`](06_chapter_Conditonal_Statement/) | Conditional statements, including `if`, `if/else`, nested conditions, and multiple branches |
| [`07_chapter_switch/`](07_chapter_switch/) | `switch` statements, grouped cases, and practice exercises |
| [`08_chapter_UserInput/`](08_chapter_UserInput/) | User input in Node.js, synchronous prompts, and reading files |
| [`09_chapter_loops/`](09_chapter_loops/) | Loop fundamentals, `for` loops, and practice questions |
| [`10_chapter_loops_While/`](10_chapter_loops_While/) | `while` loops, loop control with `break`, and practice questions |
| [`11_chapter_loops_DoWhile/`](11_chapter_loops_DoWhile/) | `do...while` loops and nested-loop practice |
| [`12_chapter_Arrays/`](12_chapter_Arrays/) | Creating, accessing, updating, searching, iterating, transforming, sorting, slicing, and combining arrays; includes destructuring and practice references |
| [`13_chapter_Functions/`](13_chapter_Functions/) | Function declarations and expressions, parameters and return values, arrow functions, IIFEs, template literals, and spread arguments |
| [`14_chapter_Var_Let_Const_Hoisting_TDZ/`](14_chapter_Var_Let_Const_Hoisting_TDZ/) | `var`, `let`, and `const`, hoisting behavior, and the temporal dead zone (TDZ) |
| [`15_chapter_Function_closure/`](15_chapter_Function_closure/) | Closures and how inner functions retain access to their outer function's scope |
| [`16_chapter_JS_String/`](16_chapter_JS_String/) | String literals and conversions, template literals, string properties and character access, and searching/checking string contents |

The chapters are intended to be explored in order. Example files are standalone learning exercises; not every file is a complete application.

## Running JavaScript examples

Install [Node.js](https://nodejs.org/) to run the command-line examples. From the repository root, run an individual file:

```sh
node 01_chapter_JS_Basics/HelloWorld.js
node 05_chapter_JS_Incre_Decre_Op/practice_Incre_Decre.js
```

The DOM chapter explains browser APIs. Examples that use browser objects such as `document` need to run in a browser page rather than directly in Node.js.

## Selenium example

The repository also includes a Maven-based Selenium and TestNG framework at [`00_chapter_Prompt_Engg/Selenium_Framwork/`](00_chapter_Prompt_Engg/Selenium_Framwork/). It contains a Salesforce login test, page objects, configuration, and a TestNG suite.

Requirements: Java 17 or later, Maven, and a supported browser (Chrome, Edge, or Firefox). To run the suite, change to the framework directory and execute:

```sh
mvn test
```

Review the test configuration before running; the suite launches a browser and accesses the Salesforce login page.

## Repository structure

```text
LearningPlaywright/
├── 00_chapter_Prompt_Engg/
│   ├── LLM_Basics/
│   └── Selenium_Framwork/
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
└── 16_chapter_JS_String/
```
