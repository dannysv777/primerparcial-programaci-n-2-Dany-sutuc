let notas=[];
let nota=1;
let contador=0;
while (nota!=0){
	nota = Number(prompt("Ingrese una nota (0 para finalizar ):"));
	if (nota != 0){
		notas[contador] = nota;
		contador = contador + 1;
	}
}
let suma = 0;
let mayoresA7 = 0;
let entre4y7 = 0;
let menoresA4 = 0;
let i = 0;
while (i < notas.length) {
	suma = suma + notas[i];

	if (notas[i] > 7) {
		mayoresA7 = mayoresA7 + 1;
	} else if (notas[i] >= 4 && notas[i] < 7){
		entre4y7 = entre4y7 + 1;
	} else if (notas[i] < 4){
		menoresA4 = menoresA4 + 1;
	}i= i+1;
}
let promedio = suma/notas.length;
let mensaje = "";
if (promedio > 7 && promedio <= 10) {
	mensaje = "PROMOCIONADO";
} else if (promedio >= 4 && promedio < 7) {
	mensaje = "REGULAR";
} else if (promedio > 0 && promedio < 4) {
	mensaje = "REPROBADO";
} else {
	mensaje = "ERROR PROMEDIO";
}
document.getElementById("resultado").innerHTML =
	"Promedio: " + promedio + "<br>" +
	mensaje + "<br><hr>" +
	"1. Notas mayores a 7: " + mayoresA7 + "<br>" +
	"2. Notas entre 4 y 7: " + entre4y7 + "<br>" +
	"3. Notas menores a 4: " + menoresA4;