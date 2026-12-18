# Strategy Design Pattern — Route Navigation (TypeScript)

A clean TypeScript implementation of the **Strategy** behavioral design pattern using a route navigation domain (`MyNavigator`) where route calculation algorithms can be switched dynamically at runtime (`InCarRoad`, `BicycleRoad`, `WalkingStrategy`).

---

## Overview

The **Strategy** pattern defines a family of algorithms, encapsulates each one inside its own class, and makes them interchangeable. `MyNavigator` acts as the **Context** that delegates route building to a `RouteStrategy` object instead of using `if / else` or `switch` statements for each transport mode.

### Components`):**[text](strategy.md)[myPatterns/behavioral/Strategy/myPatterns/behavioral/Strategy/strategy.md/behavioral/Strategy/strategy.mdmyPatterns/behavioral/Strategy/strategy.md/behavioral/Strategy/strategy.mdy.md](strategy.md)
* **Context (`MyNavigator`):** Stores start (`A`) and destination (`B`) points along with a `RouteStrategy` reference, supports changing the strategy via `setStrategy()`, and triggers calculation via `build()`.
* **Strategy Interface (`RouteStrategy`):** Declares `buildRoute(A: string, B: string): string`.
* **Concrete Strategies (`InCarRoad`, `BicycleRoad`, `WalkingStrategy`):** Implement distinct route calculation logic for driving, cycling, and walking.

---

## UML Class Diagram (ASCII)

```text
+--------------------------------------------------+           +------------------------------------------+
|                   MyNavigator                    |           |              <<interface>>               |
+--------------------------------------------------+           |              RouteStrategy               |
| - A: string                                      |<>-------->+------------------------------------------+
| - B: string                                      |           | + buildRoute(A: string, B: string): string|
| - strategy: RouteStrategy                        |           +------------------------------------------+
+--------------------------------------------------+                                  ^
| + constructor(A, B, strategy?)                   |                                  | (implements)
| + setStrategy(strategy: RouteStrategy): void     |                 +----------------+----------------+
| + build(): string                                |                 |                |                |
+--------------------------------------------------+      +--------------------+  +--------------------+  +--------------------+
                                                          |     InCarRoad      |  |    BicycleRoad     |  |  WalkingStrategy   |
                                                          +--------------------+  +--------------------+  +--------------------+
                                                          | + buildRoute(...)  |  | + buildRoute(...)  |  | + buildRoute(...)  |
                                                          +--------------------+  +--------------------+  +--------------------+
```

---

## UML Class Diagram (Mermaid)

```mermaid
%%{init: {'themeVariables': { 'fontSize': '18px'}}}%%
classDiagram
    class RouteStrategy {
        <<interface>>
        +buildRoute(A: string, B: string) string
    }

    class InCarRoad {
        +buildRoute(A: string, B: string) string
    }

    class BicycleRoad {
        +buildRoute(A: string, B: string) string
    }

    class WalkingStrategy {
        +buildRoute(A: string, B: string) string
    }

    class MyNavigator {
        -A: string
        -B: string
        -strategy: RouteStrategy
        +constructor(A: string, B: string, strategy?: RouteStrategy)
        +setStrategy(strategy: RouteStrategy) void
        +build() string
    }

    MyNavigator o--> RouteStrategy : uses
    RouteStrategy <|.. InCarRoad : implements
    RouteStrategy <|.. BicycleRoad : implements
    RouteStrategy <|.. WalkingStrategy : implements
```

---

## Key Benefits & SOLID Alignment

* **Open/Closed Principle (OCP):** You can add new travel modes (e.g., `PublicTransportStrategy`) by creating a new class that implements `RouteStrategy` without modifying `MyNavigator` or existing strategies.
* **Single Responsibility Principle (SRP):** Each strategy encapsulates only one way of calculating a route, while `MyNavigator` focuses on managing navigation state and delegating execution.
* **Runtime Flexibility:** You can switch strategies on the fly (`navigator.setStrategy(new BicycleRoad())`) without recreating the `MyNavigator` instance.

---

## Running the Example

```bash
# Compile TypeScript
tsc navigator.ts

# Run with Node.js
node navigator.js
```