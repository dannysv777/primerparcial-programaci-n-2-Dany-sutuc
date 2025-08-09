function calcularRectangulo() {
    var base = document.getElementById("baseRect").value;
    var altura = document.getElementById("alturaRect").value;
    var area = base * altura;
    var perimetro = 2 * (parseFloat(base) + parseFloat(altura));
    document.getElementById("resultadoRectangulo").innerHTML = "Área: " + area + " | Perímetro: " + perimetro;
}
