// create your classes here

class Flexible {
    trabajadores() {
        console.log("Los trabajadores de flexible son: ");
    }
}

class Ingeniero extends Flexible {
    trabajadores() {
        super.trabajadores
        console.log("Ingeniero");
    }
}

class Disenador extends Flexible {
    trabajadores() {
        console.log("Diseñador");
    }
}

var ingeniero = new Ingeniero();
var disenador = new Disenador();
ingeniero.trabajadores();
disenador.trabajadores();