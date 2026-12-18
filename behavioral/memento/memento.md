# Memento Design Pattern (TypeScript)

## Problem Statement

Implement a simple text editor with **Undo / Redo** functionality using the **Memento** behavioral design pattern. The solution must allow saving and restoring the editor's internal text state without exposing its internal fields directly to the history manager.

### Requirements

1. **`EditorMemento` (Memento)**
   - Stores an immutable snapshot of the editor's text content (`private readonly content: string`).
   - Exposes `getContent(): string` to retrieve the saved state.

2. **`HistoryMemento` (Caretaker)**
   - Maintains an ordered list of snapshots (`states: EditorMemento[]`) and a cursor index (`cursore: number = -1`) pointing to the current state.
   - `add(memento: EditorMemento): void`: Discards any "future" (redo) states after the current cursor position by truncating the array length (`this.states.length = this.cursore + 1`), pushes the new snapshot, and moves the cursor to the last element.
   - `undo(): EditorMemento | undefined`: Moves the cursor back by one step and returns the previous snapshot (or `undefined` if already at the beginning or history is empty).
   - `redo(): EditorMemento | undefined`: Moves the cursor forward by one step and returns the next snapshot (or `undefined` if already at the latest state).

3. **`Editor` (Originator)**
   - Holds the current text content (`private content: string = ""`).
   - `type(text: string): void`: Appends text to the current content.
   - `getContent(): string`: Returns the current text content.
   - `save(history: HistoryMemento): EditorMemento`: Creates a new `EditorMemento` snapshot of the current content, automatically registers it in `history` via `history.add(memento)`, and returns the snapshot.
   - `restore(memento: EditorMemento | undefined): void`: Restores the editor's content from the provided memento if it is defined.

---

## UML Class Diagram (ASCII)

```text
+-----------------------------------+
|              Editor               |
|           (Originator)            |
+-----------------------------------+
| - content: string                 |
+-----------------------------------+
| + type(text: string): void        |
| + getContent(): string            |
| + save(history: HistoryMemento)   |
|     : EditorMemento               |
| + restore(m: EditorMemento|undef) |
|     : void                        |
+-----------------------------------+
       |                    |
       | creates /          | uses
       | restores           | (save)
       v                    v
+--------------------+   +--------------------------------+
|   EditorMemento    |   |        HistoryMemento          |
|     (Memento)      |   |          (Caretaker)           |
+--------------------+   +--------------------------------+
| - content: string  |   | - states: EditorMemento[]      |
|   (readonly)       |   | - cursore: number              |
+--------------------+   +--------------------------------+
| + getContent()     |   | + add(m: EditorMemento): void  |
|     : string       |   | + undo(): EditorMemento|undef  |
+--------------------+   | + redo(): EditorMemento|undef  |
           ^             +--------------------------------+
           |                      |
           +----------------------+
               stores (0..*)