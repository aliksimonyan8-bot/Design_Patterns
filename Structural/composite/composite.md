# Composite Design Pattern (TypeScript)

## Problem Statement

Implement a nested box and product pricing system using the **Composite** structural design pattern. A `Box` can contain individual `Product` items as well as other `Box` instances (forming a tree structure). Calling `getPrice()` on any box or product must uniformly calculate and return the total price across all nested items without special-case checks on the client side.

### Requirements

1. **`Item` (Component Interface)**
   - Declares `getPrice(): number` and `getName(): string` so single products and composite boxes share the same interface.

2. **`Product` (Leaf)**
   - Implements `Item`.
   - Stores `name: string` and `price: number`.
   - `getPrice(): number`: Returns the product's own price.
   - `getName(): string`: Returns the product's name.

3. **`Box` (Composite)**
   - Implements `Item`.
   - Maintains `private itemBox: Item[] = []` and a `name: string`.
   - `addItem(item: Item | Box): void`: Appends a product or nested box into `itemBox`.
   - `getName(): string`: Returns the box's name.
   - `getPrice(): number`: Sums `el.getPrice()` across all elements in `itemBox` using `reduce` starting from `0`.

---

## UML Class Diagram (ASCII)

```text
+-----------------------------------+
|           <<interface>>           |
|               Item                |
+-----------------------------------+
| + getPrice(): number              |
| + getName(): string               |
+-----------------------------------+
          ^               ^
          | implements    | implements
          |               |
+--------------------+ +-----------------------------------+
|      Product       | |                Box                |
|       (Leaf)       | |            (Composite)            |
+--------------------+ +-----------------------------------+
| - name: string     | | - itemBox: Item[] = []            |
| - price: number    | | - name: string                    |
+--------------------+ +-----------------------------------+
| + getPrice()       | | + addItem(item: Item|Box): void   |
|     : number       | | + getName(): string               |
| + getName()        | | + getPrice(): number              |
|     : string       | +-----------------------------------+
+--------------------+                  |
                                        | aggregates (0..*)
                                        v
                                      [Item]