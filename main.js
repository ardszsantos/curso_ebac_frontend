function Fighter(nome, weapon, age) {
    this.weapon = weapon;
    this.nome = nome;
    this.age = age;

    this.Greetings = function () {
        return `My name is ${nome}, i am ${age} and my waepon is the ${weapon}!`
    }
}

function Assasin(nome, weapon, age) {
    Fighter.call(this, nome, weapon, age)
}

function Warrior(nome, weapon, age) {
    Fighter.call(this, nome, weapon, age)
}


const Julius = new Warrior("Julius", "Sword", 45);
const Pedro =  new Assasin("Pedro", "Dagger", 34);


console.log(Pedro.Greetings());
console.log(Julius.Greetings());

