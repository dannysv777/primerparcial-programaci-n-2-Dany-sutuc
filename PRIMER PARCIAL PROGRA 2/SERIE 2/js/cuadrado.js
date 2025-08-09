function calcularCuadrado() {
    var lado = document.getElementById("lado").value;
    var area = lado * lado;
    var perimetro = lado * 4;
    document.getElementById("resultadoCuadrado").innerHTML = "Área: " + area + " | Perímetro: " + perimetro;
}
