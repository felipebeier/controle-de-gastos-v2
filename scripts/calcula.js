function calcular(){
//Pegar valor    
let valor=(document.getElementById("entrada").value);

//Pegar categoria
let categoria=(document.getElementById("tipo"));

//alimentacao
//transporte
//lazer 
//outros
//total
//Vetor que vai guardar os valores

//pega o valor dos paragrafos
let vAlimentacao = document.getElementById("alimentacao").textContent;
let vTransporte = document.getElementById("transporte").textContent;
let vLazer = document.getElementById("lazer").textContent;
let vOutros = document.getElementById("outros").textContent;
let vTotal = document.getElementById("total").textContent;


//alimenta o valores array
let valores = [
    vAlimentacao=vAlimentacao.split("R$"), 
    vTransporte=vTransporte.split("R$"),
    vLazer=vLazer.split("R$"),
    vOutros=vOutros.split("R$"),
    vTotal=vTotal.split("R$")      
];


//troca a , pelo .
for(let i=0;i<valores.length;i++){
    valores[i][1]=valores[i][1].replace(",",".");
    valores[i][1]=parseFloat(valores[i][1]);
}

switch(tipo.value){
    case "alimentacao":
        valores[0][1]+=parseFloat(valor);
        document.getElementById("alimentacao").textContent="Alimentação: R$"+valores[0][1].toFixed(2).replace(".",",");
        document.getElementById("total").textContent="Total de gastos: R$"+(valores[4][1]+=parseFloat(valor)).toFixed(2).replace(".",",");
        break;
    case "transporte":
        valores[1][1]+=parseFloat(valor);
        document.getElementById("transporte").textContent="Transporte: R$"+valores[1][1].toFixed(2).replace(".",",");
        document.getElementById("total").textContent="Total de gastos: R$"+(valores[4][1]+=parseFloat(valor)).toFixed(2).replace(".",",");
        break;
    case "lazer":
        valores[2][1]+=parseFloat(valor);
        document.getElementById("lazer").textContent="Lazer: R$"+valores[2][1].toFixed(2).replace(".",",");
        document.getElementById("total").textContent="Total de gastos: R$"+(valores[4][1]+=parseFloat(valor)).toFixed(2).replace(".",",");
        break;
    case "outros":
        valores[3][1]+=parseFloat(valor);
        document.getElementById("outros").textContent="Outros: R$"+valores[3][1].toFixed(2).replace(".",",");
        document.getElementById("total").textContent="Total de gastos: R$"+(valores[4][1]+=parseFloat(valor)).toFixed(2).replace(".",",");
        break;
}
//////////////////////////////

// let vAlimentacao = document.getElementById("alimentacao").textContent;
// let vTransporte = document.getElementById("transporte").textContent;
// let vLazer = document.getElementById("lazer").textContent;
// let vOutros = document.getElementById("outros").textContent;
// let vTotal = document.getElementById("total").textContent;
///////////////////////////

///////////////////////////
}