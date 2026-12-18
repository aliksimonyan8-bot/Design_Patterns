class EditorMemento {
  constructor(private readonly content: string) {}

  getContent(): string {
    return this.content;
  }
}

class HistoryMemento {
  private states: EditorMemento[] = [];
  private cursore: number = -1;

  // Այս մեթոդը կանչվում է Editor.save()-ի ներսից
  add(memento: EditorMemento): void {
    this.states.length = this.cursore + 1;
    this.states.push(memento);
    this.cursore = this.states.length - 1;
  }

  undo(): EditorMemento | undefined {
    if (this.cursore <= 0) {
      return undefined;
    }
    this.cursore--;
    return this.states[this.cursore];
  }

  redo(): EditorMemento | undefined {
    if (this.cursore >= this.states.length - 1) {
      return undefined;
    }
    this.cursore++;
    return this.states[this.cursore];
  }
}

class Editor {
  private content: string = "";

  type(text: string): void {
    this.content += text;
  }

  getContent(): string {
    return this.content;
  }

  save(history: HistoryMemento): EditorMemento {
    const memento = new EditorMemento(this.content);
    history.add(memento); // Լցվում է պատմության զանգվածի մեջ հենց save()-ի ժամանակ
    return memento;
  }

  restore(memento: EditorMemento | undefined): void {
    if (memento) {
      this.content = memento.getContent();
    }
  }
}
const editor = new Editor();
const history1 = new HistoryMemento();

editor.type("Hello");
editor.save(history1); // ["Hello"], cursore = 0

editor.type(" World");
editor.save(history1); // ["Hello", "Hello World"], cursore = 1

editor.type("!");
editor.save(history1); // ["Hello", "Hello World", "Hello World!"], cursore = 2

editor.restore(history1.undo());
console.log(editor.getContent()); // "Hello World"

editor.restore(history1.undo());
console.log(editor.getContent()); // "Hello"

editor.restore(history1.redo());
console.log(editor.getContent())