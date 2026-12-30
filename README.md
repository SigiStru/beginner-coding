# Beginner Coding Journey

I'm Belmin Hrnjic, a CNC programmer and operator learning JavaScript. I use problems from the machine shop to practice writing software. For example, how should a program handle a machine reading that is lower than the previous one?

[JavaScript exercises](JavaScript/README.md) · [CNC machine management](Projects/cnc-machine-management.js) · [Employee management](Projects/employee-management.js)

## Console projects

| Project | What it does | What I practiced |
| --- | --- | --- |
| [CNC Machine Management](Projects/cnc-machine-management.js) | Tracks operating hours, calculates costs and reports when service is due. It rejects decreases in recorded hours and nonpositive hourly rates. | Classes, getters, setters and input validation |
| [Employee Management](Projects/employee-management.js) | Tracks raises, experience, bonuses and employment status. It generates a report for each employee. | Methods, early returns, percentage calculations and template literals |

## How to run the projects

Install [Node.js](https://nodejs.org/), open a terminal in the repository root and run either command.

```bash
node Projects/cnc-machine-management.js
node Projects/employee-management.js
```

Both examples run without additional npm packages. They intentionally test invalid inputs, so validation messages are expected.

In the CNC example, try changing the last hours reading to a lower value. The final report should keep the last accepted reading of 6,000 hours. At 120 BAM per hour, the total stays at 720,000 BAM. The 5,000-hour service threshold is an assumption for this exercise.

## Learning progress

The [JavaScript folder](JavaScript/) contains 71 exercise files across seven learning modules and a practice folder. The two console projects live separately in [Projects](Projects/).

| Module | Concepts covered | Status |
| --- | --- | --- |
| [01 · Fundamentals](JavaScript/01-Fundamentals/) | Variables, data types, arithmetic, strings and array methods | Completed |
| [02 · Functions](JavaScript/02-Functions/) | Parameters, arguments, scope, return values and queues | Completed |
| [03 · Conditionals](JavaScript/03-Conditionals/) | Booleans, comparisons, logical operators, branching and early returns | Completed |
| [04 · Objects and arrays](JavaScript/04-Objects-and-Arrays/) | Nested data, lookup objects, dynamic property access and updates | Completed |
| [05 · Loops](JavaScript/05-Loops/) | While, do...while, for and nested loops, counting and filtering | Completed |
| [06 · Modern JavaScript](JavaScript/06-Modern-JavaScript/) | Arrow functions, default and rest parameters, spread, destructuring, template literals, method shorthand and `this` | In progress |
| [07 · Classes and accessors](JavaScript/07-Classes-and-Accessors/) | Constructors, instances, prototypes, getters, setters and validation | Basics completed |
| [Practice](JavaScript/Practice/) | Exercises combining multiple topics | Ongoing |

### Latest learning milestone

**December 30, 2026**

I tested how the machine class handles invalid data at two different points. When a machine is created with invalid hours and an invalid rate, it starts at 0 hours and 80 BAM per hour. Once it has valid readings, rejected updates leave those readings unchanged.

**Next topic** — JavaScript modules, including named and default exports and imports.

## Practice challenges

- **Data lookup and updates** — Profile Lookup, Record Collection, Music Collection, [Product Lookup](JavaScript/Practice/03-product-lookup.js) and [Student Lookup](JavaScript/Practice/05-student-lookup.js)
- **Calculations** — Salary Calculator, Order Price Calculator, [Shopping Cart](JavaScript/Practice/01-shopping-cart.js) and [Employee Performance](JavaScript/Practice/04-employee-performance.js)
- **Control flow** — Queue Management, Golf Score Calculator, Counting Cards, FizzBuzz, Random Number Generator and Grading System
- **CNC data** — [Machine Upgrades](JavaScript/Practice/06-machine-upgrades.js) with independent copies of nested objects and arrays

## Tools and next steps

I work with JavaScript (ES6+), Node.js, Visual Studio Code, Git and GitHub. After JavaScript modules, I plan to learn HTML, CSS, DOM manipulation and browser events. My first planned browser project is a JavaScript quiz, followed by a calculator and a to-do list.

## About the author

### Belmin Hrnjic

**CNC Programmer & Operator | Aspiring Software Developer**

I have seven years of professional experience in precision manufacturing, CNC machining and CAM programming, including approximately three years leading a team.

I interpret technical drawings, develop and run machining programs, select cutting tools, adjust machining parameters and correct dimensions. My work includes troubleshooting and quality control on 3-axis and 5-axis machines.

### Technical experience

| Area | Experience |
| --- | --- |
| CAM software | ESPRIT CAM |
| CNC control systems | HAAS, FANUC, HEIDENHAIN |
| HAAS UMC series | UMC-500, UMC-500SS, UMC-750, UMC-750SS |
| Other HAAS machines | VR-11, GM-2, GM-2-5AX, VM-3, VM-6, VF-2, VF-6, VF-9 |
| Additional machines | AXA with HEIDENHAIN control, Skymill and PONC with FANUC control |

### Transition into software development

CNC programming taught me to break complex jobs into operations, check intermediate results and trace errors back to their source. I bring those habits to software development. My long-term goal is to build web applications that help manufacturing teams manage work orders, tools and quality checks.


---

*Learning by doing, one step at a time.*

> **"I'm learning to code to understand AI, not to compete with it."**
