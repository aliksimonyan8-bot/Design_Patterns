# Flyweight Design Pattern (TypeScript)

## Problem Statement

Implement a forest rendering system using the **Flyweight** structural design pattern. When planting many trees in a forest, storing duplicate intrinsic attributes (`name`, `color`, `maxHeight`) on every tree wastes memory. Shared tree types must be cached and reused by a factory (`TreeFactory`) using an array, while each `Tree` keeps only its own extrinsic coordinates (`x`, `y`) and a reference to its shared `TreeType`.

### Requirements

1. **`TreeType` (Flyweight)**
   - Stores shared (intrinsic) state: `name: string`, `color: string`, and `maxHeight: number`.
   - `draw(x: number, y: number): string`: Formats and returns a description combining the extrinsic coordinates `(x, y)` with the intrinsic tree properties.

2. **`TreeFactory` (Flyweight Factory)**
   - Maintains an internal array of cached types (`private trees: TreeType[] = []`).
   - `getTreeType(name: string, color: string, maxHeight: number): TreeType`: Searches `this.trees` with `find()` for an existing match across all three fields; returns it if found, otherwise creates a new `TreeType`, pushes it to `this.trees`, and returns it.
   - `countOfType(): number`: Returns the number of unique cached `TreeType` instances.

3. **`Tree` (Context)**
   - Stores extrinsic state (`x: number`, `y: number`) and a reference to a shared `type: TreeType`.
   - `plant(): string`: Delegates rendering to `this.type.draw(this.x, this.y)`.

4. **`Forest` (Client / Container)**
   - Holds `private forestTrees: Tree[] = []` and `private factory: TreeFactory = new TreeFactory()`.
   - `plantTree(x: number, y: number, name: string, color: string, maxHeight: number): void`: Retrieves or creates the `TreeType` via `factory`, constructs a `Tree`, and stores it in `forestTrees`.
   - `renderAll(): string[]`: Maps over `forestTrees` and collects each tree's `plant()` output.
   - `getStats(): { totalTrees: number; uniqueTypes: number }`: Returns total planted trees and unique `TreeType` count.

---

## UML Class Diagram (ASCII)

```text
+--------------------------------------+
|                Forest                |
+--------------------------------------+
| - forestTrees: Tree[] = []           |
| - factory: TreeFactory               |
+--------------------------------------+
| + plantTree(x, y, name, color,       |
|     maxHeight: number): void         |
| + renderAll(): string[]              |
| + getStats(): { totalTrees;          |
|     uniqueTypes }                    |
+--------------------------------------+
     |                        |
     | owns (0..*)            | uses (1)
     v                        v
+------------------+  +------------------------------------+
|       Tree       |  |            TreeFactory             |
+------------------+  +------------------------------------+
| + x: number      |  | - trees: TreeType[] = []           |
| + y: number      |  +------------------------------------+
| + type: TreeType |  | + getTreeType(name, color,         |
| +----------------+  |     maxHeight): TreeType           |
| + plant(): string|  | + countOfType(): number            |
+------------------+  +------------------------------------+
     |                        |
     | shares (1)             | caches (0..*)
     +-----------+------------+
                 |
                 v
+------------------------------------+
|              TreeType              |
|             (Flyweight)            |
+------------------------------------+
| + name: string                     |
| + color: string                    |
| + maxHeight: number                |
+------------------------------------+
| + draw(x: number, y: number)       |
|     : string                       |
+------------------------------------+