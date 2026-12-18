# Chain of Responsibility Design Pattern (TypeScript)

## Problem Statement

Implement a user validation pipeline using the **Chain of Responsibility** behavioral design pattern. A `User` object must pass sequentially through multiple validation handlers before being accepted: login length check (`Handler_1`), active account status check (`Handler_2`), and password verification (`Handler_3`). Each handler either rejects the request (`false`) or passes it along the chain to the next handler.

### Requirements

1. **`Handler` (Handler Interface)**
   - `setNext(h: Handler | null): void`: Links the next handler in the chain.
   - `handle(user: User): boolean`: Validates the user and delegates to `nextHandler` if valid.

2. **`BaseHandler` (Base Handler)**
   - Implements `Handler`.
   - Stores `protected nextHandler: Handler | null = null`.
   - Provides `setNext(h: Handler): void` and a default `handle(user: User): boolean` implementation.

3. **`User` (Request / Payload)**
   - Holds `id: number`, `name: string`, `login: string`, `password: string`, and `isActive: boolean` (defaults to `true`).
   - Exposes getters/methods: `getInfo(): string`, `get Id(): number`, `getLogin(): string` (trimmed), `get hashCodeOfPassword(): string`, and `get userIsActive(): boolean`.

4. **Concrete Handlers**
   - **`Handler_1`**: Checks whether `user.getLogin().length` equals `loginLangth` (`8`). If valid, forwards to `nextHandler` (or returns `true` if at the end of the chain); otherwise returns `false`.
   - **`Handler_2`**: Checks `user.userIsActive`. If `true`, forwards to `nextHandler` (or returns `true` if at the end); otherwise returns `false`.
   - **`Handler_3`**: Compares `user.hashCodeOfPassword` against `getUserHashFromDB(user.Id)`. If equal, forwards to `nextHandler` (or returns `true` if at the end); otherwise returns `false`.

---

## UML Class Diagram (ASCII)

```text
+-----------------------------------+
|           <<interface>>           |
|              Handler              |
+-----------------------------------+
| + setNext(h: Handler | null): void|
| + handle(user: User): boolean     |
+-----------------------------------+
                  ^
                  | implements
                  |
+-----------------------------------+
|            BaseHandler            |
+-----------------------------------+
| # nextHandler: Handler | null     |
+-----------------------------------+
| + setNext(h: Handler): void       |
| + handle(user: User): boolean     |
+-----------------------------------+
   ^             ^             ^
   | extends     | extends     | extends
   |             |             |
+------------+ +------------+ +---------------------------------+
| Handler_1  | | Handler_2  | |            Handler_3            |
+------------+ +------------+ +---------------------------------+
| - login    | |            | | + getUserHashFromDB(id: number) |
|   Langth:8 | |            | |     : string                    |
+------------+ +------------+ +---------------------------------+
| + handle(  | | + handle(  | | + handle(user: User): boolean   |
|   user:User| |   user:User| |                                 |
| ): boolean | | ): boolean | |                                 |
+------------+ +------------+ +---------------------------------+
        |             |                         |
        +-------------+-------------------------+
                      |
                      | inspects
                      v
+-----------------------------------+
|               User                |
+-----------------------------------+
| - id: number                      |
| - name: string                    |
| - login: string                   |
| - password: string                |
| - isActive: boolean               |
+-----------------------------------+
| + getInfo(): string               |
| + get Id(): number                |
| + getLogin(): string              |
| + get hashCodeOfPassword(): str   |
| + get userIsActive(): boolean     |
+-----------------------------------+