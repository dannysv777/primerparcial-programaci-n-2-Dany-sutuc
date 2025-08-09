function mostrarVector() {
    var numeros = [];
    for (var i = 1; i <= 10; i++) {
        numeros.push(document.getElementById("num" + i).value);
    }
    numeros.reverse();
    document.getElementById("resultado").innerHTML = "Invertido: " + numeros.join(", ");
}
