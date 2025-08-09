function calcularEsfera() {
    var radio = document.getElementById("radioEsfera").value;
    var pi = 3.1416;
    var area = 4 * pi * (radio * radio);
    document.getElementById("resultadoEsfera").innerHTML = "Área: " + area;
}
