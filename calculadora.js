function calcular(){
    //dados iniciais
    let valorPeso = parseFloat(document.getElementById("peso").value);
    let valorAltura = parseFloat(document.getElementById("altura").value);

    //processamentos de dados
    let calculoAltura = valorPeso / (valorAltura * valorAltura);
                
    //saída
    document.getElementById("valorImc").textContent = "Resultado: " + calculoAltura.toFixed(2);

    //saída de classificação
    let classificação = "";

    if(calculoAltura < 18.5) {
        classificação = "Classificação IMC: Baixo peso"}else if(calculoAltura  <24.9) {
        classificação = "Classificação IMC: Peso normal"}else if(calculoAltura <29.9) {
        classificação = "Classificação IMC: Sobrepeso"}else if(calculoAltura <34.9) {
        classificação = "Classificação IMC: Obesidade grau 1"}else if(calculoAltura <39.9) {
        classificação = "Classificação IMC: Obesidade grau 2"}else{console.log("Classificação IMC: Obesidade grau 3")}

    document.getElementById("classImc").textContent = classificação
}