# Observer Design Pattern (TypeScript)

## Problem Statement

Implement a radio dispatch notification system using the **Observer** behavioral design pattern. A central command radio (`CommandCenterRadio`) broadcasts messages to multiple subscribed security officers (`SecurityOfficer`). Officers can dynamically subscribe, unsubscribe, and toggle their radio status (active/inactive) to control whether they receive incoming broadcasts.

### Requirements

1. **`RadioObserver` (Observer Interface)**
   - Defines the contract for receiving broadcasts via `receive(message: string): void`.

2. **`SecurityOfficer` (Concrete Observer)**
   - Implements `RadioObserver`.
   - Stores `name: string` and `isActive: boolean` (defaults to `true`).
   - `getNeme(): string`: Returns the officer's name.
   - `getInfo(): any[]`: Returns the officer's name and active status as an array.
   - `setActive(status: boolean): void`: Enables or disables the officer's radio.
   - `receive(message: string): void`: Logs the received message only if `isActive` is `true`.

3. **`CommandCenterRadio` (Subject)**
   - Maintains a list of subscribed observers (`securityOfficers: RadioObserver[]`).
   - `addSecurityOfficer(securityOfficer: RadioObserver): void`: Subscribes an officer to the radio channel.
   - `removeSecurityOfficer(securityOfficer: RadioObserver): void`: Unsubscribes an officer from the radio channel.
   - `callAll(massige: string): void`: Broadcasts a message to all currently subscribed officers by calling their `receive()` method.

---

## UML Class Diagram (ASCII)

```text
+--------------------------------------------------+
|               CommandCenterRadio                 |
|                    (Subject)                     |
+--------------------------------------------------+
| - securityOfficers: RadioObserver[]              |
+--------------------------------------------------+
| + addSecurityOfficer(o: RadioObserver): void     |
| + removeSecurityOfficer(o: RadioObserver): void  |
| + callAll(massige: string): void                 |
+--------------------------------------------------+
                        |
                        | notifies (0..*)
                        v
            +---------------------------+
            |      <<interface>>        |
            |       RadioObserver       |
            +---------------------------+
            | + receive(msg: string)    |
            |     : void                |
            +---------------------------+
                        ^
                        | implements
                        |
            +---------------------------+
            |      SecurityOfficer      |
            |    (Concrete Observer)    |
            +---------------------------+
            | - name: string            |
            | - isActive: boolean       |
            +---------------------------+
            | + getNeme(): string       |
            | + getInfo(): any[]        |
            | + setActive(s: boolean)   |
            |     : void                |
            | + receive(msg: string)    |
            |     : void                |
            +---------------------------+