function calcularTriangulo() {
    var base = document.getElementById("baseTri").value;
    var altura = document.getElementById("alturaTri").value;
    var area = (base * altura) / 2;
    document.getElementById("resultadoTriangulo").innerHTML = "Área: " + area;
}
