# Abstract Factory Design Pattern (TypeScript)

## Problem Statement

Implement a furniture creation system for themed rooms (`"modern"` and `"victorian"`) using the **Abstract Factory** creational design pattern. The client code (`furnishRoom` / `startApp`) must create families of related products (`Chair` and `Table`) through a common factory interface (`RoomFactory`) so that furniture styles always stay consistent within a room without coupling client code to concrete product classes.

### Requirements

1. **Product Interfaces**
   - **`Chair`**: Defines `hasLegs(): number` and `sitOn(): string`.
   - **`Table`**: Defines `hasSurface(): boolean` and `putItem(item: string): string`.

2. **Abstract Factory**
   - **`RoomFactory`**: Declares `createChair(): Chair` and `createTable(): Table`.

3. **Concrete Products**
   - **`ModernChair`**: Implements `Chair` with default `legs: number = 1`, `hasLegs()`, and `sitOn()`.
   - **`ModernTable`**: Implements `Table` with `hasSurface()` and `putItem(item: string)`.
   - **`VictorianChair`**: Implements `Chair` with default `legs: number = 4`, `hasLegs()`, and `sitOn()`.
   - **`VictorianTable`**: Implements `Table` with `hasSurface()` and `putItem(item: string)`.

4. **Concrete Factories & Client Flow**
   - **`ModernFactory`**: Implements `RoomFactory` to return `ModernChair` and `ModernTable` instances.
   - **`VictorianFactory`**: Implements `RoomFactory` to return `VictorianChair` and `VictorianTable` instances.
   - **`furnishRoom(factory: RoomFactory)`**: Uses the provided factory to create a chair and table and logs their behavior.
   - **`startApp(style: RoomStyle)`**: Selects `ModernFactory` or `VictorianFactory` based on `RoomStyle` (`"modern" | "victorian"`) and calls `furnishRoom(factory)`.

---

## UML Class Diagram (ASCII)

```text
+-----------------------------------+       creates       +--------------------+
|         <<interface>>           | --------------------> |   <<interface>>    |
|            RoomFactory            |                       |       Chair        |
+-----------------------------------+                       +--------------------+
| + createChair(): Chair            |                       | + hasLegs(): numb  |
| + createTable(): Table            |                       | + sitOn(): string  |
+-----------------------------------+                       +--------------------+
          ^               ^                                      ^          ^
          | implements    | implements                           |          |
          |               |                               +----------+  +----------+
+--------------------+ +--------------------+               |             |
|   ModernFactory    | |  VictorianFactory  |        +-------------+ +----------------+
+--------------------+ +--------------------+        | ModernChair | | VictorianChair |
| + createChair()    | | + createChair()    |        +-------------+ +----------------+
|     : Chair        | |     : Chair        |        | - legs: 1   | | - legs: 4      |
| + createTable()    | | + createTable()    |        +-------------+ +----------------+
|     : Table        | |     : Table        |        | + hasLegs() | | + hasLegs()    |
+--------------------+ +--------------------+        | + sitOn()   | | + sitOn()      |
          |                        |                  +-------------+ +----------------+
          |                        |
          | creates                | creates
          v                        v
+-----------------------------------+                       +--------------------+
|   <<interface>> / Concrete Tables |                       |   <<interface>>    |
|   ModernTable / VictorianTable    | <-------------------- |       Table        |
+-----------------------------------+      implements       +--------------------+
| + hasSurface(): boolean           |                       | + hasSurface():bool|
| + putItem(item: string): string   |                       | + putItem(item)    |
+-----------------------------------+                       +--------------------+