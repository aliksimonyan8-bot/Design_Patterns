# Command Design Pattern — Car Engine Control (TypeScript)

A clean TypeScript implementation of the **Command** behavioral design pattern using a vehicle ignition control scenario (`CarButton`), encapsulating engine actions (`StartEngineCommand`, `StopEngineCommand`) as standalone objects with built-in **Undo** support.

---

## Overview

The **Command** pattern turns a request into a stand-alone object that contains all information about the request. This decouples the object that invokes the operation (`CarButton`) from the object that knows how to perform it (`Engine`), while enabling action history and undo capabilities (`pressUndo()`).

### Components
* **Invoker (`CarButton`):** Holds a reference to the `currentCommand` and `lastExecutedCommand`. Triggers execution via `press()` and reverses the last action via `pressUndo()`.
* **Command Interface (`Command`):** Declares the execution contract: `execute(): string` and `undo(): string`.
* **Concrete Commands (`StartEngineCommand`, `StopEngineCommand`):** Bind a receiver (`Engine`) to an action (`start()` or `stop()`) and define how to undo that action.
* **Receiver (`Engine`):** Contains the core business logic (`start()`, `stop()`, `getStatus()`) and tracks `isRunning` state.

---

## UML Class Diagram (ASCII)

```text
+-----------------------------------+
|             CarButton             |
+-----------------------------------+
| - currentCommand?: Command        |
| - lastExecutedCommand?: Command   |
+-----------------------------------+
| + setCommand(cmd: Command): void  |
| + press(): string                 |
| + pressUndo(): string             |
+-----------------------------------+
                  |
                  | <> (Aggregation)
                  v
+-----------------------------------+
|           <<interface>>           |
|              Command              |
+-----------------------------------+
| + execute(): string               |
| + undo(): string                  |
+-----------------------------------+
                  ^
                  | (Implements)
        +---------+---------+
        |                   |
+---------------+   +---------------+
|StartEngineCmd |   | StopEngineCmd |
+---------------+   +---------------+
|- engine:Engine|   |- engine:Engine|
+---------------+   +---------------+
|+ execute()    |   |+ execute()    |
|+ undo()       |   |+ undo()       |
+---------------+   +---------------+
        |                   |
        +---------+---------+
                  | (Controls)
                  v
+-----------------------------------+
|              Engine               |
+-----------------------------------+
| - isRunning: boolean              |
+-----------------------------------+
| + start(): string                 |
| + stop(): string                  |
| + getStatus(): boolean            |
+-----------------------------------+
```

---

## UML Class Diagram (Mermaid)

```mermaid
%%{init: {'themeVariables': { 'fontSize': '18px'}}}%%
classDiagram
    class Command {
        <<interface>>
        +execute() string
        +undo() string
    }

    class Engine {
        -isRunning: boolean
        +start() string
        +stop() string
        +getStatus() boolean
    }

    class StartEngineCommand {
        -engine: Engine
        +constructor(engine: Engine)
        +execute() string
        +undo() string
    }

    class StopEngineCommand {
        -engine: Engine
        +constructor(engine: Engine)
        +execute() string
        +undo() string
    }

    class CarButton {
        -currentCommand?: Command
        -lastExecutedCommand?: Command
        +setCommand(command: Command) void
        +press() string
        +pressUndo() string
    }

    CarButton o--> Command : invokes
    Command <|.. StartEngineCommand : implements
    Command <|.. StopEngineCommand : implements
    StartEngineCommand --> Engine : controls
    StopEngineCommand --> Engine : controls
```

---

## Key Benefits & SOLID Alignment

* **Single Responsibility Principle (SRP):** `CarButton` only handles button presses and command history, `Engine` only manages its own state, and each command encapsulates a single action.
* **Open/Closed Principle (OCP):** New commands (e.g., `HonkHornCommand` or `LockDoorsCommand`) can be added without modifying `CarButton` or existing commands.
* **Decoupling & Undo Support:** The invoker has zero knowledge of `Engine` internals, making it trivial to swap commands at runtime or reverse the last executed operation via `pressUndo()`.

---

## Running the Example

```bash
# Compile TypeScript
tsc command.ts

# Run with Node.js
node command.js
```