# State Design Pattern (TypeScript)

## Problem Statement

Implement a lamp switch system using the **State** behavioral design pattern. Instead of using conditional statements (`if/else` or `switch`) inside the `Lamp` class to check whether it is currently on or off, the lamp delegates its `click()` behavior to its current state object (`OnState` or `OffState`). Each state handles the press action and transitions the lamp to the next state.

### Requirements

1. **`LampState` (State Interface)**
   - Declares `press(lamp: Lamp): string` to handle the button press and update the lamp's state.

2. **`Lamp` (Context)**
   - Holds a private reference to the current state (`private state: LampState`).
   - `setState(newState: LampState): void`: Updates the lamp's active state.
   - `click(): string`: Delegates the press action to `this.state.press(this)` and returns the resulting status message.

3. **Concrete States**
   - **`OffState`**: Implements `LampState`. On `press(lamp)`, transitions the lamp to `new OnState()` and returns `"Lamp is on"`.
   - **`OnState`**: Implements `LampState`. On `press(lamp)`, transitions the lamp to `new OffState()` and returns `"Lamp is off"`.

---

## UML Class Diagram (ASCII)

```text
+-----------------------------------+       delegates       +-----------------------------------+
|               Lamp                | --------------------> |           <<interface>>           |
|             (Context)             |                       |             LampState             |
+-----------------------------------+                       +-----------------------------------+
| - state: LampState                |                       | + press(lamp: Lamp): string       |
+-----------------------------------+                       +-----------------------------------+
| + constructor(state: LampState)   |                                         ^
| + setState(s: LampState): void    |                                         | implements
| + click(): string                 |                          +--------------+--------------+
+-----------------------------------+                          |                             |
                                                      +------------------+          +------------------+
                                                      |     OffState     |          |     OnState      |
                                                      | (Concrete State) |          | (Concrete State) |
                                                      +------------------+          +------------------+
                                                      | + press(l: Lamp) |          | + press(l: Lamp) |
                                                      |     : string     |          |     : string     |
                                                      +------------------+          +------------------+
                                                               |                             |
                                                               +--- transitions between -----+