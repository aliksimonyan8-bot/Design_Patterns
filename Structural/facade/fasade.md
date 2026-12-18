# Facade Design Pattern (TypeScript)

## Problem Statement

Implement a simplified **AutoStart / Stop** car control system using the **Facade** structural design pattern. The solution must provide a single, easy-to-use interface (`CarFacade`) that coordinates multiple independent subsystems (`Engine`, `Doors`, and `ClimateControl`) without requiring the client to interact with each subsystem directly.

### Requirements

1. **Subsystems**
   - **`Engine`**: Manages the engine state with `start(): string` and `stop(): string`.
   - **`Doors`**: Manages the door locks with `lock(): string` and `unlock(): string`.
   - **`ClimateControl`**: Manages the cabin temperature with `setTemp(deg: number): string` and `turnOff(): string`.

2. **`CarFacade` (Facade)**
   - Initializes and holds private references to `Engine`, `Doors`, and `ClimateControl`.
   - `readyToDrive(): string[]`: Unlocks the doors, starts the engine, and sets the climate control to `22` degrees, returning the results in order.
   - `parkAndLeave(): string[]`: Turns off the climate control, stops the engine, and locks the doors, returning the results in order.

---

## UML Class Diagram (ASCII)

```text
+-----------------------------------+
|             CarFacade             |
|              (Facade)             |
+-----------------------------------+
| - engine: Engine                  |
| - doors: Doors                    |
| - climate: ClimateControl         |
+-----------------------------------+
| + constructor()                   |
| + readyToDrive(): string[]        |
| + parkAndLeave(): string[]        |
+-----------------------------------+
     |            |             |
     | uses       | uses        | uses
     v            v             v
+--------------+  +--------------+  +---------------------------+
|    Engine    |  |    Doors     |  |      ClimateControl       |
+--------------+  +--------------+  +---------------------------+
| + start()    |  | + lock()     |  | + setTemp(deg: number)    |
|     : string |  |     : string |  |     : string              |
| + stop()     |  | + unlock()   |  | + turnOff()               |
|     : string |  |     : string |  |     : string              |
+--------------+  +--------------+  +---------------------------+