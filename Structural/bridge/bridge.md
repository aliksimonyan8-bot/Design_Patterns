# Bridge Design Pattern (TypeScript)

A clean, practical implementation of the **Bridge** structural design pattern in TypeScript, demonstrating how to decouple an abstraction (`Shape`) from its implementation (`Color`) so both hierarchies can evolve independently.

---

## Problem: Combinatorial Explosion

When a class hierarchy varies across two independent dimensions—such as **shape** (`Circle`, `Square`, `Triangle`) and **color** (`Red`, `Blue`, `Yellow`)—relying solely on inheritance leads to an exponential growth of subclasses ($N \times M$):

- `RedCircle`, `BlueCircle`, `YellowCircle`
- `RedSquare`, `BlueSquare`, `YellowSquare`
- `RedTriangle`, `BlueTriangle`, `YellowTriangle`

Adding one new shape or one new color forces you to create multiple new combination classes, making the codebase rigid and hard to maintain.

---

## Solution: Composition Over Inheritance

The **Bridge** pattern splits the monolithic hierarchy into two separate hierarchies connected via **composition**:

1. **Abstraction (`Shape`):** Holds a reference to a `Color` interface and delegates color-related behavior to it. Subclasses (`Circle`, `Square`, `Triangle`) focus strictly on geometric shape logic.
2. **Implementation (`Color`):** Defines the interface for color operations, implemented independently by concrete classes (`Red`, `Blue`, `Yellow`).

With this structure, adding a new shape (`Triangle`) or a new color (`Yellow`) requires creating only **one** new class without modifying `Shape` or any existing classes ($N + M$ classes total).

---

## UML Class Diagram

```text
+-----------------------+               +-----------------------+
|      <<interface>>    |               |       <<abstract>>    |
|         Color         |               |         Shape         |
+-----------------------+               +-----------------------+
| + applyColor(): string|<--------------+ # color: Color        |
+-----------------------+   has-a       +-----------------------+
           ^            (Composition)   | + Shape(c: Color)     |
           |                            | + draw(): void        |
     +-----+-----+                      +-----------------------+
     |     |     |                                   ^
+-----+ +----+ +------+                   +---------+---------+
| Red | |Blue| |Yellow|                   |         |         |
+-----+ +----+ +------+            +--------+ +--------+ +--------+
                                   | Circle | | Square | |Triangle|
                                   +--------+ +--------+ +--------+