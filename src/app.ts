//Crear criminales y detectives: Ciudad llena de personajes criminales y detectives.

abstract class Person {
	constructor(public name: string) {}

	abstract introduce(): void;
}

class Criminal extends Person {
	constructor(public dangerousLevel: number, name: string) {
		super(name);
	}

	introduce() {
		console.log(
			`I am ${this.name}, a criminal with a dangerous level ${this.dangerousLevel}`,
		);
	}

	commitCrime() {
		console.log(`${this.name} has commited a crime...`);
	}
}

class Detective extends Person {
	range: string;

	constructor(range: string, name: string) {
		super(name);
		this.range = range;
	}

	introduce() {
		console.log(`I am the detective ${this.name}, my range is ${this.range}`);
	}

	investigate(criminal: Criminal) {
		console.log(`${this.name} is investigating to ${criminal.name}`);
	}
}

/*const criminal1 = new Criminal(10, "The smile")
const criminal2 = new Criminal(8, "The shadow")
const detective1 = new Detective("Inspector", "Ramírez")

criminal1.introduce()
detective1.introduce()*/

// Definir los casos: Cada caso policial debe investigarse. Usamos las clases abtractas y herencia.

abstract class Case {
	constructor(public title: string, public criminal: Criminal) {}

	abstract resolve(detective: Detective): void;
}

class TheftCase extends Case {
	resolve(detective: Detective) {
		console.log(`🔎 Case: ${this.title}`);
		detective.investigate(this.criminal);
		console.log(
			`${this.criminal.name} stole a bank, but ${detective.name} has catch it!`,
		);
	}
}

class MurderCase extends Case {
	resolve(detective: Detective): void {
		console.log(`🔎 Case: ${this.title}`);
		detective.investigate(this.criminal);
		console.log(
			`${detective.name} dicovered evidence against ${this.criminal.name}, solved case!`,
		);
	}
}

/*const case1 = new TheftCase("Central Bank robbery", criminal1)
case1.resolve(detective1)*/

// Pruebas y evidencia: Un caso tiene evidencias y no puede cerrase.
interface Evidence {
	description: string;
	show(): void;
}

class Trace implements Evidence {
	constructor(public description: string) {}

	show() {
		console.log(`👣 footprint found ${this.description}`);
	}
}

class VideoSurveillance implements Evidence {
	constructor(public description: string) {}

	show(): void {
		console.log(`🎞 VideoSurveillance: ${this.description}`);
	}
}

/*const footprint = new Trace("Footprint on the bank door")
const video = new VideoSurveillance("Video of the robbery: Camera shows criminal found")

footprint.show()
video.show()*/

// Paso 4: Resoolver casos con evidencias.

class CasewithEvidences extends Case {
	evidences: Evidence[] = [];

	addEvidence(e: Evidence) {
		this.evidences.push(e);
	}

	resolve(detective: Detective) {
		console.log(`🔎 Case: ${this.title}`);
		detective.investigate(this.criminal);

		if (this.evidences.length === 0) {
			console.log(
				`❌ ${detective.name} cannot solve the case, no evidences found against ${this.criminal.name}.`,
			);
		} else {
			console.log(
				`✔ ${detective.name} resolve the case with ${this.evidences.length} evidences`,
			);
			this.evidences.forEach((e) => e.show());
		}
	}
}

/*const e1 = new Trace("Footprint on the counter")
const e2 = new VideoSurveillance("Camera captured the car's license plate")

console.log("::::::::::::::")

const case2 = new CasewithEvidences("Jewerly store robbery", criminal2)
case2.addEvidence(e1)
case2.addEvidence(e2)
case2.resolve(detective1)*/

// Crear criminal:
const c1 = new Criminal(4, 'The Fox');
const c2 = new Criminal(9, 'The Shark');

//Crear los detectives:
const d1 = new Detective('Inspector', 'Ramirez');
const d2 = new Detective('Sergeant', 'Lopez');

const theftCase = new TheftCase('National Museum robbery', c1);
const murderCase = new CasewithEvidences('Murder in the hotel', c2);

murderCase.addEvidence(new Trace('Footprint in the room'));
murderCase.addEvidence(new Trace('Footprint on the bed'));
murderCase.addEvidence(
	new VideoSurveillance('Video shows to suspect leaving the hotel'),
);

theftCase.resolve(d1);
murderCase.resolve(d2);
