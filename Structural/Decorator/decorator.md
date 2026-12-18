Clothing Layer Description Generator (Decorator Pattern)

Build a TypeScript module using the **Decorator** design pattern to compose clothing layers dynamically and format their description string.

## Requirements

1. Define a `Layer` interface with an `info(): string` method.
2. Implement a concrete base component `Shirt` that implements `Layer` and returns `"shirt"` from `info()`.
3. Implement decorator classes `Sweater` and `Jacket` that implement `Layer` and wrap another `Layer` (`next: Layer`) passed to their constructor.
4. Each decorator's `info()` method must delegate to `this.next.info()` and append its own layer label (`" + sweater"` or `" + jacket"`), preserving composition order when layers are nested in different sequences (for example, `Jacket(Sweater(Shirt))` vs. `Sweater(Jacket(Shirt))`).

## UML Class Diagram

```text
           +--------------------+
           |     <<interface>>  |
           |       Layer        |
           +--------------------+
           | + info(): string   |
           +--------------------+
             ^        ^       ^
             |        |       | (implements)
   +---------+        |       +---------+
   |                  |                 |
+------------+  +------------+   +------------+
|   Shirt    |  |  Sweater   |   |   Jacket   |
+------------+  +------------+   +------------+
|            |  | - next     |   | - next     |
+------------+  +------------+   +------------+
| + info()   |  | + info()   |   | + info()   |
+------------+  +------------+   +------------+
                      |                 |
                      +-------->--------+ (wraps next: Layer)
```
