# Adapter Design Pattern (TypeScript)

A clean, practical implementation of the **Adapter** structural design pattern in TypeScript, demonstrating how incompatible interfaces (`ModernPrinter` and `OldPrinter`) can work together without modifying existing code.

---

## Problem

The application (`Client`) expects a standard modern printing interface (`ModernPrinter`) that exposes a simple `print(text: string): string` method. However, an existing legacy component (`OldPrinter`) provides an incompatible method signature: `oldPrint(text: string, countPages: number): string`.

Modifying `Client` to handle `OldPrinter` directly would tightly couple the client to a specific legacy implementation and violate the **Open/Closed** and **Dependency Inversion** principles.

---

## Solution

Introduce an **Adapter** class that:
1. Implements the `ModernPrinter` target interface expected by `Client`.
2. Wraps an instance of `OldPrinter` via composition.
3. Translates calls from `print(text)` into `oldPrint(text, text.length)` internally.

---

## UML Class Diagram

```text
+-----------------------------------+          +------------------------------------+
|              Client               |--------->|           <<interface>>            |
+-----------------------------------+          |           ModernPrinter            |
| - printer: ModernPrinter          |          +------------------------------------+
+-----------------------------------+          | + print(text: string): string      |
| + Client(printer: ModernPrinter)  |          +------------------------------------+
| + printText(text: string): string |                            ^
+-----------------------------------+                            | implements
                                                                 |
                                               +------------------------------------+          +---------------------------------------------------+
                                               |              Adapter               |--------->|                    OldPrinter                     |
                                               +------------------------------------+  has-a   +---------------------------------------------------+
                                               | - oldPrinter: OldPrinter           | (wraps)  | + oldPrint(text: string, countPages: number): string |
                                               +------------------------------------+          +---------------------------------------------------+
                                               | + Adapter(oldPrinter: OldPrinter)  |
                                               | + print(text: string): string      |
                                               +------------------------------------+