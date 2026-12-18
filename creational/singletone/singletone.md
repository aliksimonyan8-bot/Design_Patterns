# Singleton Design Pattern (TypeScript)

## Problem Statement

Implement a single shared football match state manager (`GameState`) using the **Singleton** creational design pattern. The match score and elapsed time must be displayed in three different places (TV, stadium screen / Ekran, and Online), all reading from the exact same single instance so the score stays synchronized everywhere.

### Requirements

1. **Types & Interfaces**
   - `Team`: `"ourteam" | "yourteam"`
   - `MatchSnapshot`: Defines `{ ourScore: number; yourScore: number; minute: number }`.

2. **`GameState` (Singleton)**
   - Maintains a single private static reference: `private static instance: GameState | null = null`.
   - Declares a `private constructor()` to prevent direct instantiation with `new GameState()`.
   - **`static getInstance(): GameState`**: Lazily creates the single instance on the first call and returns the same instance on all subsequent calls.
   - **`scoreGoal(team: Team): void`**: Increments `ourScore` if `team === "ourteam"`, otherwise increments `yourScore`.
   - **`tickMinute(minutes: number = 1): void`**: Validates that `minutes` is not negative (throws a `RangeError` otherwise) and advances the match minute.
   - **`getState(): MatchSnapshot`**: Returns a snapshot object containing the current `ourScore`, `yourScore`, and `minute`.

---

## UML Class Diagram (ASCII)

```text
+-------------------------------------------------+
|                   GameState                     |
|                  (Singleton)                    |
+-------------------------------------------------+
| - {static} instance: GameState | null = null    |
| - ourScore: number = 0                          |
| - yourScore: number = 0                         |
| - minute: number = 0                            |
+-------------------------------------------------+
| - constructor()                                 |
| + {static} getInstance(): GameState             |
| + scoreGoal(team: Team): void                   |
| + tickMinute(minutes?: number): void            |
| + getState(): MatchSnapshot                     |
+-------------------------------------------------+
                        ^
                        | (calls getInstance())
         +--------------+--------------+
         |              |              |
   +-----------+  +-----------+  +-----------+
   | renderTV  |  |renderEkran|  |renderOnl. |
   +-----------+  +-----------+  +-----------+