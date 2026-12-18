# Builder Design Pattern (TypeScript)

## Problem Statement

Implement a step-by-step vehicle configurator using the **Builder** creational design pattern. The goal is to build customizable cars (`"jeep"`, `"sedan"`, `"coupe"`) with fluent method chaining (`this`) and default values, avoiding large, hard-to-read constructors with many positional arguments while validating inputs such as engine displacement.

### Requirements

1. **Types**
   - `CarType`: `"jeep" | "sedan" | "coupe"`
   - `EngineType`: `"diesel" | "benzin"`
   - `Trim`: `"base" | "full"`

2. **`Car` (Product)**
   - Stores `type: CarType` (default `"sedan"`), `engine: string[]` (default `["benzin", "1,8 litr"]`), and `trim: Trim` (default `"base"`).
   - `getDetails(): string`: Returns a formatted summary of the car's type, engine details, and trim level.

3. **`CarBuilder` (Builder)**
   - Maintains default configuration fields (`type = "sedan"`, `engine = ["benzin", "1.8 litr"]`, `trim = "base"`).
   - `setType(type: CarType): this`: Sets the car type and returns `this` for chaining.
   - `setEngine(engine: EngineType, litr: number): this`: Validates that `engine` is provided and `litr` is greater than `0` (throwing a `TypeError` otherwise), updates `this.engine` to `[engine, "${litr} litr"]`, and returns `this`.
   - `setTrim(trim: Trim): this`: Sets the trim level and returns `this`.
   - `build(): Car`: Instantiates and returns a `Car` with a copied engine array (`[...this.engine]`) so later builder mutations do not affect already built cars.

---

## UML Class Diagram (ASCII)

```text
+--------------------------------------------------+
|                       Car                        |
+--------------------------------------------------+
| - type: CarType = "sedan"                        |
| - engine: string[] = ["benzin", "1,8 litr"]      |
| - trim: Trim = "base"                            |
+--------------------------------------------------+
| + getDetails(): string                           |
+--------------------------------------------------+
                         ^
                         | <<creates>>
                         |
+--------------------------------------------------+
|                    CarBuilder                    |
+--------------------------------------------------+
| - type: CarType = "sedan"                        |
| - engine: string[] = ["benzin", "1.8 litr"]      |
| - trim: Trim = "base"                            |
+--------------------------------------------------+
| + setType(type: CarType): this                   |
| + setEngine(engine: EngineType, litr: num): this |
| + setTrim(trim: Trim): this                      |
| + build(): Car                                   |
+--------------------------------------------------+
                         ^
                         | (uses / chains)
                         |
               +-------------------+
               |   Client Code     |
               +-------------------+