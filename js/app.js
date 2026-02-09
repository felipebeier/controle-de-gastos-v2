// app.js
import { Gasto, ControleGastos } from './classes.js';
import { formatarMoeda } from './utils.js';
import {limparInput} from './utils.js'

// 1. Criamos a "central de inteligência"
const controle = new ControleGastos();

// 2. Selecionamos os elementos do HTML
const inputValor = document.getElementById("entrada");
const selectCategoria = document.getElementById("tipo");
const btnAdicionar = document.getElementById("adicionar");

// 3. Selecionamos onde os resultados vão aparecer
const pAlimentacao = document.getElementById("alimentacao");
const pTransporte = document.getElementById("transporte");
const pLazer = document.getElementById("lazer");
const pOutros = document.getElementById("outros");
const pTotal = document.getElementById("total");


////////////////////////////////////
btnAdicionar.addEventListener("click", () => {
    // A. Pegar os valores que estão nos campos agora
    const valor = inputValor.value;
    const categoria = selectCategoria.value;

    // B. Criar um novo objeto de Gasto
    const novoGasto = new Gasto(categoria, valor);

    // C. Mandar esse gasto para dentro da nossa lista no 'controle'
    controle.adicionarGasto(novoGasto);

    // D. Atualizar a tela 
    console.log("Lista atual de gastos:", controle.gastos);
    //Atualizando interface
    
    const totalAlimentacao = controle.calculaTotalPorCategoria("alimentacao");
    const totalTransporte = controle.calculaTotalPorCategoria("transporte");
    const totalLazer = controle.calculaTotalPorCategoria("lazer");
    const totalOutros = controle.calculaTotalPorCategoria("outros");
    const totalTotal = controle.calculaGastosTotal();
    
    pAlimentacao.textContent = `Alimentação: ${formatarMoeda(totalAlimentacao)}`;
    pTransporte.textContent = `Transporte: ${formatarMoeda(totalTransporte)}`;
    pLazer.textContent = `Lazer: ${formatarMoeda(totalLazer)}`;
    pOutros.textContent = `Outros: ${formatarMoeda(totalOutros)}`;
    pTotal.textContent = `Total: ${formatarMoeda(totalTotal)}`;
    limparInput(inputValor);

});
/////////////////////////////////////

