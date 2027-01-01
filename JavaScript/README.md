# JavaScript practice

## [08 · JavaScript modules](08-Modules/)

In the [CNC production report](08-Modules/06-Combined-Exports/), I combined three modules.

- [Machine.js](08-Modules/06-Combined-Exports/Machine.js) exports the machine class by default and `calculateMachineCost` by name.
- [production.js](08-Modules/06-Combined-Exports/production.js) exports functions for machining time, material weight and material cost.
- [main.js](08-Modules/06-Combined-Exports/main.js) imports the class as `CncMachine`, aliases the cost function as `machineCost` and groups the production functions under `production`.

Run the report from the repository root.

```bash
node JavaScript/08-Modules/06-Combined-Exports/main.js
```

For 40 parts at 15 minutes each, the order takes 10 hours. At 100 BAM per hour, machining costs 1,000 BAM. Each part uses 2 kg of material at 5 BAM per kg, adding 400 BAM to the order. The total is **1,400 BAM**, or **35 BAM per part**.

I tested two cases where the price matters. Omitting the price uses the default of 5 BAM per kg. Passing `0` explicitly makes the material cost zero.

## December 14–30, 2026

These exercises build on the first six modules. Each file runs independently with Node.js. Run the examples below from the repository root.

| Dates | Focus | Examples |
|---|---|---|
| Dec 14–21 | Combining arrays, calculating totals and returning early | [Shopping cart](Practice/01-shopping-cart.js), [product lookup](Practice/03-product-lookup.js), [student lookup](Practice/05-student-lookup.js) |
| Dec 22–24 | Copying nested data, destructuring parameters and formatting reports | [Nested copies](06-Modern-JavaScript/14-object-rest-and-nested-copies.js), [machine upgrades](Practice/06-machine-upgrades.js) |
| Dec 29 | Object methods, return values and shared prototypes | [Methods](06-Modern-JavaScript/18-method-shorthand.js), [prototypes](07-Classes-and-Accessors/02-methods-and-prototypes.js) |
| Dec 30 | Calculating values on access and validating updates | [Getters](07-Classes-and-Accessors/03-getters.js), [machine report](07-Classes-and-Accessors/04-machine-report.js) |

## Console projects

### [CNC machine management](../Projects/cnc-machine-management.js)

The setters reject negative hours, decreases in recorded hours and nonpositive hourly rates. Invalid initial values fall back to 0 hours and 80 BAM per hour. Later invalid updates preserve the last accepted values.

```bash
node Projects/cnc-machine-management.js
```

The example intentionally triggers validation messages. The last report shows 6,000 hours at 120 BAM per hour, for a total of 720,000 BAM. The 5,000-hour service threshold is an exercise assumption.

### [Employee management](../Projects/employee-management.js)

The class tracks salary changes, seniority, bonuses and active status. Each employee keeps the last calculated bonus until the next call to `calculateBonus()`.

```bash
node Projects/employee-management.js
```

The final raise changes the base salary to 3,000 BAM. The stored bonus stays at 220 BAM, so the total is 3,220 BAM.
