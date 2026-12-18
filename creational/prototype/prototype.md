# Prototype Design Pattern (TypeScript)

## Problem Statement

Implement player configuration cloning (`PlayerConfig`) using the **Prototype** creational design pattern. The goal is to clone an existing player configuration instance into a new object so that modifying the clone's inventory (`items`) or other fields does not mutate the original prototype instance.

### Requirements

1. **`Cloneable<T>` (Prototype Interface)**
   - Declares `clone(): T` to return a cloned instance of type `T`.

2. **`PlayerConfig` (Concrete Prototype)**
   - Implements `Cloneable<PlayerConfig>`.
   - Stores `nickname: string`, `level: number`, and `items: string[]` (defaults to `[]`).
   - `clone(): PlayerConfig`: Creates a new `PlayerConfig` instance with a copied `items` array (`[...this.items]`) so changes to `cloned.items` do not affect `base.items`.

---

## UML Class Diagram (ASCII)

```text
+-----------------------------------+
|           <<interface>>           |
|           Cloneable<T>            |
+-----------------------------------+
| + clone(): T                      |
+-----------------------------------+
                  ^
                  | implements
                  |
+-----------------------------------+
|           PlayerConfig            |
|       (Concrete Prototype)        |
+-----------------------------------+
| + nickname: string                |
| + level: number                   |
| + items: string[]                 |
+-----------------------------------+
| + constructor(                    |
|     nickname: string,             |
|     level: number,                |
|     items: string[] = []          |
|   )                               |
| + clone(): PlayerConfig           |
+-----------------------------------+
                  ^
                  | clones
                  |
        +-------------------+
        |    Client Code    |
        +-------------------+