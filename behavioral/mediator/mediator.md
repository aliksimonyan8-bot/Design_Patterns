# Mediator Design Pattern (TypeScript)

## Problem Statement

Implement a chat room messaging system using the **Mediator** behavioral design pattern. Instead of allowing `User` objects to hold direct references to one another and send messages directly, all communication must go through a central mediator (`Chat`). This reduces coupling between users and centralizes message routing.

### Requirements

1. **`ChatMediator` (Mediator Interface)**
   - `join(user: ChatUser): void`: Registers a user in the chat room.
   - `send(message: string, sender: ChatUser): void`: Routes a message from the sender to all other registered users.

2. **`ChatUser` (Colleague Interface)**
   - `readonly name: string`: The user's display name.
   - `setMediator(mediator: ChatMediator): void`: Assigns the mediator responsible for handling the user's messages.
   - `say(message: string): void`: Sends a message through the assigned mediator.
   - `receive(message: string, from: string): void`: Handles an incoming message from another user.

3. **`Chat` (Concrete Mediator)**
   - Implements `ChatMediator`.
   - Maintains a list of connected users (`private users: ChatUser[] = []`).
   - `join(user: ChatUser): void`: Adds the user to the list and sets itself as the user's mediator via `user.setMediator(this)`.
   - `send(message: string, sender: ChatUser): void`: Broadcasts the message to every user in the room except the `sender`.

4. **`User` (Concrete Colleague)**
   - Implements `ChatUser`.
   - Holds an optional reference to the mediator (`private mediator?: ChatMediator`).
   - `say(message: string): void`: Delegates message sending to `this.mediator.send(message, this)` if a mediator is set.
   - `setMediator(mediator: ChatMediator): void`: Stores the mediator reference.
   - `receive(message: string, from: string): void`: Logs the received message along with the sender's name.

---

## UML Class Diagram (ASCII)

```text
+------------------------------------------+
|              <<interface>>               |
|               ChatMediator               |
+------------------------------------------+
| + join(user: ChatUser): void             |
| + send(msg: string, sender: ChatUser)    |
|     : void                               |
+------------------------------------------+
                    ^
                    | implements
                    |
+------------------------------------------+
|                   Chat                   |
|           (Concrete Mediator)            |
+------------------------------------------+
| - users: ChatUser[]                      |
+------------------------------------------+
| + join(user: ChatUser): void             |
| + send(msg: string, sender: ChatUser)    |
|     : void                               |
+------------------------------------------+
                    |
                    | manages / notifies (0..*)
                    v
+------------------------------------------+
|              <<interface>>               |
|                 ChatUser                 |
+------------------------------------------+
| + name: string (readonly)                |
+------------------------------------------+
| + setMediator(m: ChatMediator): void     |
| + say(message: string): void             |
| + receive(msg: string, from: string)     |
|     : void                               |
+------------------------------------------+
                    ^
                    | implements
                    |
+------------------------------------------+
|                   User                   |
|           (Concrete Colleague)           |
+------------------------------------------+
| - mediator?: ChatMediator                |
| + name: string (readonly)                |
+------------------------------------------+
| + constructor(name: string)              |
| + setMediator(m: ChatMediator): void     |
| + say(message: string): void             |
| + receive(msg: string, from: string)     |
|     : void                               |
+------------------------------------------+