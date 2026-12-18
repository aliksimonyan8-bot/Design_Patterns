# Visitor Design Pattern (TypeScript)

A clean, domain-driven TypeScript implementation of the **Visitor** behavioral design pattern using an educational scenario: **Teachers** explaining lessons differently depending on the **Student's** learning style (`VisualStudent` vs. `PracticalStudent`).

---

## Overview

The **Visitor** pattern lets you separate algorithms (teaching methods) from the objects on which they operate (students). Using **Double Dispatch**, a student delegates the explanation logic to the visiting teacher without relying on conditional checks (`if / instanceof`).

### Domain Participants
* **Element Interface (`Student`):** Declares `accept(teacher: Teacher): string` and `getName(): string`.
* **Concrete Elements (`VisualStudent`, `PracticalStudent`):** Implement `accept()` by passing `this` to the corresponding visitor method (`visitVisualStudent(this)` or `visitPracticalStudent(this)`).
* **Visitor Interface (`Teacher`):** Declares visit methods for each concrete student type.
* **Concrete Visitors (`MathLectuarTeacher`, `ProgramingTeacher`):** Implement tailored teaching approaches for each type of student.

---

## UML Class Diagram

```text
                +-----------------------------------------------+
                |                 <<interface>>                 |
                |                    Student                    |
                +-----------------------------------------------+
                | + getName(): string                           |
                | + accept(teacher: Teacher): string            |
                +-----------------------------------------------+
                                        ^
                                        | (Implements)
                    +-------------------+-------------------+
                    |                                       |
+---------------------------------------+   +---------------------------------------+
|             VisualStudent             |   |           PracticalStudent            |
+---------------------------------------+   +---------------------------------------+
| - name: string                        |   | - name: string                        |
+---------------------------------------+   +---------------------------------------+
| + accept(teacher: Teacher): string    |   | + accept(teacher: Teacher): string    |
| + getName(): string                   |   | + getName(): string                   |
+---------------------------------------+   +---------------------------------------+
                    |                                       |
                    +-------------------+-------------------+
                                        |
                                        | (Passes 'this' to)
                                        v
            +-------------------------------------------------------+
            |                     <<interface>>                     |
            |                        Teacher                        |
            +-------------------------------------------------------+
            | + getName(): string                                   |
            | + visitVisualStudent(student: VisualStudent): string  |
            | + visitPracticalStudent(student: PracticalStudent): str|
            +-------------------------------------------------------+
                                        ^
                                        | (Implements)
                    +-------------------+-------------------+
                    |                                       |
+---------------------------------------+   +---------------------------------------+
|          MathLectuarTeacher           |   |           ProgramingTeacher           |
+---------------------------------------+   +---------------------------------------+
| - name: string                        |   | - name: string                        |
+---------------------------------------+   +---------------------------------------+
| + getName(): string                   |   | + getName(): string                   |
| + visitVisualStudent(s: VisualStudent)|   | + visitVisualStudent(s: VisualStudent)|
| + visitPracticalStudent(s: Practical..|   | + visitPracticalStudent(s: Practical..|
+---------------------------------------+   +---------------------------------------+
```

---

## How Double Dispatch Works

1. The client calls `student.accept(teacher)`.
2. Inside `VisualStudent.accept(teacher)`, the student calls `teacher.visitVisualStudent(this)`.
3. The teacher executes the specialized algorithm for a visual learner and returns the explanation.

---

## SOLID Principles Trade-offs

| Principle | Status | Explanation |
| :--- | :--- | :--- |
| **Open/Closed (OCP)** | ✅ / ⚠️ | **Satisfied** when adding new visitors (e.g., adding `ProgramingTeacher` requires zero changes to `Student` classes). **Violated** when adding a new `Student` subtype, as `Teacher` and all concrete teachers must be updated. |
| **Single Responsibility (SRP)** | ✅ | Teaching algorithms are isolated inside dedicated `Teacher` classes rather than bloating `Student` classes. |
| **Interface Segregation (ISP)** | ⚠️ | Every `Teacher` must implement methods for all `Student` types, even if a teacher only teaches one specific group. *(Can be solved via the Acyclic Visitor variation).* |
| **Dependency Inversion (DIP)** | ⚠️ | The `Teacher` interface depends directly on concrete element classes (`VisualStudent`, `PracticalStudent`). |

---

## Running the Example

```bash
# Compile TypeScript
tsc index.ts

# Run with Node.js
node index.js
```

### Expected Output

```text
bacatrum em xndiry  Garegin-in tesoghakan orinakov 
 yes haskaca ynker Ashotyan
bacatrum em Alisa-in xndir lucelov 
 yes haskaca ynker Ashotyan
bacatrum em Garegin-in xndzornerov 
 yes haskaca ynker Bashinjaghyan
bacatrum em Alisa-in code grelov 
 yes haskaca ynker Bashinjaghyan
```