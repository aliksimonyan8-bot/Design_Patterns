/* Խնդիր. Խաղացողի կարգավորման կլոնավորում (Prototype Pattern)
Նպատակը
Ստեղծել խաղացողի կարգավորումների (PlayerConfig) օբյեկտներ՝ առկա նմուշը կլոնավորելու միջոցով,
 որպեսզի կլոնի փոփոխությունները չազդեն սկզբնական օբյեկտի վրա։ */
 export{}
interface Cloneable<T> {
  clone(): T;
}

class PlayerConfig implements Cloneable <PlayerConfig> {
  constructor(
    public nickname: string,
    public level: number,
    public items: string[] = [],
  ) {}

  clone(): PlayerConfig {
    const cloneItems :string [] = [...this.items ,"capi"] ;
    if(this.level < 50 ){
        throw new Error("ches karogh klonavorel qani vor kyanq chune ");
    }
    /* clone(): PlayerConfig {
    return new PlayerConfig(this.nickname, this.level, [...this.items]);
  } */ //senc 
    return  new PlayerConfig(this.nickname + "_clone", this.level-5, cloneItems);
    
    }
}

// --- Ստուգման օրինակներ ---

const base = new PlayerConfig("Archer", 6, ["dagger"]);
const cloned = base.clone();

cloned.items.push("potion");

console.log(base !== cloned); // true
console.log(base.items); // [ 'dagger' ]
console.log(cloned.items); // [ 'dagger', 'capi', 'potion' ]
console.log(cloned.level); // 1
