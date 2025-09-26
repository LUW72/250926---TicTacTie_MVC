import TTTElemView from "./TTTElemView.js";

export default class TTTView
{

    #szuloElem  = "";
    #lista = []

    constructor(lista, szuloElem) 
    {
        this.#lista = lista
        this.#szuloElem = szuloElem
        this.megjelenit()
    }

    megjelenit()
    {
        for (let index = 0; index < this.#lista.length; index++) 
        {
            new TTTElemView(this.#szuloElem, this.#lista, index);
        }
    }
}