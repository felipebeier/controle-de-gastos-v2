export class Gasto {
    #valor;
    #categoria; 
    constructor(categoria, valor){
        this.#valor = parseFloat(valor);
        this.#categoria=categoria;
    }
    get valor() {
        return this.#valor;
    }

    get categoria() {
        return this.#categoria;
    }
}

export class ControleGastos{
    gastos=[];
    constructor(){
    
    }
    adicionarGasto(gasto){
        this.gastos=[...this.gastos, gasto]
    }
    calculaTotalPorCategoria(categoria){
        return this.gastos
        .filter(g=> g.categoria === categoria)
        .reduce((soma, atual)=>soma +atual.valor,0);
    }
    calculaGastosTotal(){
        return this.gastos.reduce((soma,atual)=>soma+atual.valor,0)
    }
}
