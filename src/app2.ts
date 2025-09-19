console.log('Hola Mundo');

//Tipos de datos básicos:
let life: number = 100;
let playerName: string = 'Samus Aran';
let isAlive: boolean = true;

//tarea para ya! Crearse las variables nombreAlien, nivel de peligro, esta vivo
let alienName: string = 'Elías';
let dangerousLeve: number = 1000000;
let isInWorld: boolean = true;

// Arrays and Tuplas:
let armas: (string | number)[] = ['Pistola láser', 'Escopeta', 'Lanzallamas'];
//Solo en caso que se requiera colocar 2 tipos de datos dentro del array.

// Tuplas son arreglos limitados por el desarrollador
let position: [number, number] = [10, 20];

//Crear un array con 3 tipos de zombies y una tupla que represente su posición x, y en el mapa.
let zombies: string[] = ['Clio', 'Sergio', 'Mali'];
let zombiesPosition: [number, number] = [-50, 10];

//* Enums: Para que escoja entre una serie de opciones establecida por el desrrollador. Para ser muy estricto.
enum Dificult {
	Easy,
	Normal,
	Dificult,
	Nightmare,
}

let level: Dificult = Dificult.Dificult;

//Crear un enum tipo enemegigo con valores zombie, alien o robot y declara una variable con tú enemigo favorito

enum enemyType {
	Zombie,
	Alien,
	Robot,
}

let favoriteEnemy: enemyType = enemyType.Robot;

//Funciones: Reciben parametros y podemos indicarles el tipado
function attack(player: string, damage: number) {
	return `${player} do an atack and generate ${damage} points of life.`;
}

console.log(attack('Mali', 100));

// Crear una función curar que reciba la vida actual y la cantidad de curación y retorne la nueva vida

//objetos: para tiparlos se requiere una interfaz que es un contrato que se debe cumplir
interface Character {
	name: string;
	life: number;
	weapon?: string; // ? Hace referencia a que puede colocarse o no, pero en caso de quitarse debe tener 100% un arma
}

let hero: Character = {
	name: 'Marcus',
	life: 100,
	weapon: 'rifle',
};

//Crear una interfaz llamada zombie con propiedades name, velocity and isMutant
interface Zombie {
	name: string;
	velocity: number;
	isMutant: boolean;
}

//Genéricos: Tipo de dato que permite escribir codigo reutilizable, que puede funcionar con diferentes tipos de datos manteniendo la seguridad del tipado. Se usa el párametro <T> que actua como marcador de posición y es epleado para reemplazar el tipado de una función.
function box<T>(item: T): T {
	return item;
}

console.log(box('Magic Sword'));
console.log(box(300));

// Union types
// type tambien te permite crear una interface
type Enemy = 'Zombie' | 'Allien' | 'Robot';
let enemy: Enemy;
enemy = 'Zombie';
console.log(enemy);

type Cordinate = [number, number];
let playerPosition: Cordinate = [6, 20];

// La programación orientada a objetos está basada en clases y son la representación de un objeto en la vida real, por ejemplo un animal y estas clases van a tener dos cosas: caracteristicas y funcionalidades.

class Criminal {
	//Propiedades:
	public name: string;
	private dangerousLevel: number;

	//Todas las clases tienen un método general llamado constructor que contruye el resultado de la clase que es un objeto y se le deben proporcionar las propiedades ya establecidas en la clase
	// Método reservado:
	constructor(name: string, dangerousLevel: number) {
		this.name = name;
		this.dangerousLevel = dangerousLevel;
	}

	commitCrime() {
		console.log(`${this.name} has commited one crime. ${this.dangerousLevel}`);
	}
}

//Instancia: resultado de lo que construye la clase
const criminal1 = new Criminal('Mali', 10000);
const criminal2 = new Criminal('Serch', 3);

//console.log(criminal1.dangerousLevel) No permite el acceso fuera de la clase ya que es un dato privado.
console.log(criminal2);

//Encapsulamiento: Hace referencia a la protección de datos con modificadores de acceso en una clase public y private y solo se puede acceder a e esas propiedades, dentro de la clase definida

//Herencia:
class Thief extends Criminal {
	robar() {
		return `${this.name} has stolen one bank`;
	}
}

class Assesin extends Criminal {
	asesinar() {
		return `${this.name} has commited one murder`;
	}
}

const thief = new Thief('Pepito', 4);
console.log(thief.robar());

const assesin = new Assesin('Pepita', 6);
console.log(assesin.asesinar());

//Investigar sobre polimorfismo
//Capacidad de una clasae para alterar el comportamiento de los metodos del componente padre
class CriminalPoli {
	name: string;

	constructor(name: string) {
		this.name = name;
	}

	commitCrime() {
		console.log(`${this.name} has commit one generic crime`);
	}
}

class Hacker extends CriminalPoli {
	commitCrime() {
		console.log(`${this.name} hackeo the bancary system`);
	}
}

class Kidnapper extends CriminalPoli {
	commitCrime(): void {
		console.log(`${this.name} has kidnapper one businessman.`);
	}
}

const kidnapper = new Kidnapper('Panchito');
kidnapper.commitCrime();

//Cuando tengo la clase padre y la clase hija modifica la funcionalidad eso es polimorfismo.

//Abstracción: Sirve para crear plantillas obligatorias que fuerzan a las clases hijas a implementar ciertos métodos, es decir, todo lo que sea abstracto se tiene que implementar sí o sí.
abstract class Case {
	title: string;

	constructor(title: string) {
		this.title = title;
	}

	abstract investigate(): void;

	abstract closedCase(): void;
}

class CaseStole extends Case {
	investigate(): void {
		console.log(`Investigating the stole: ${this.title}`);
	}

	closedCase(): void {}
}

interface Suspecht {
	name: string;
	giveAlibi(): void;
}

class Witness implements Suspecht {
	name: string;
	constructor(name: string) {
		this.name = name;
	}

	giveAlibi(): void {
		console.log(`${this.name} say: "I was in another place."`);
	}
}

//La interfaz se usa para dar tipado a las clases y las clases abstractas es cuando quieres tipar clases, trabajar con herencia, etc... en ese caso se usa la clase abstracta, de lo contrario solo la interfaz.

//Interfaces en clases

//Inyección de dependencias
