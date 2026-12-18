# Template Method Design Pattern (TypeScript)

## Problem Statement

Implement a breakfast preparation workflow using the **Template Method** behavioral design pattern. The base class (`Breakfast`) defines the fixed skeleton of the algorithm in `prepare()` (boil water, brew the main item, and optionally add extras). Subclasses (`CoffeeBreakfast` and `TeaBreakfast`) implement the required brewing step and may optionally override the hook method (`addExtras()`) without changing the overall sequence of steps.

### Requirements

1. **`Breakfast` (Abstract Class)**
   - **`prepare(): void`** *(Template Method)*: Calls the preparation steps in fixed order: `boilWater()`, `brewMainItem()`, and `addExtras()`.
   - **`private boilWater(): void`**: Common step shared by all subclasses; logs `"water is ok"`.
   - **`protected abstract brewMainItem(): void`**: Abstract step that every subclass must implement.
   - **`protected addExtras(): void {}`** *(Hook Method)*: Optional step with an empty default implementation that subclasses can override.

2. **Concrete Classes**
   - **`CoffeeBreakfast`**: Implements `brewMainItem()` to log `"make coffe"` and overrides `addExtras()` to log `"add sugare"`.
   - **`TeaBreakfast`**: Implements `brewMainItem()` to log `"make tea"` and uses the default empty `addExtras()` hook.

---

## UML Class Diagram (ASCII)

```text
+--------------------------------------+
|          <<abstract>>                |
|            Breakfast                 |
+--------------------------------------+
| + prepare(): void  [template method] |
| - boilWater(): void                  |
| # brewMainItem(): void  [abstract]   |
| # addExtras(): void     [hook]       |
+--------------------------------------+
           ^                ^
           | extends        | extends
           |                |
+-----------------------+ +-----------------------+
|    CoffeeBreakfast    | |     TeaBreakfast      |
+-----------------------+ +-----------------------+
| # brewMainItem():void | | # brewMainItem():void |
| # addExtras(): void   | |                       |
+-----------------------+ +-----------------------+