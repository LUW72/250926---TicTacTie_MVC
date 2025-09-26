export default class TTTElemView
{

    #lista = []
    #szuloElem = "";
    #gombElem = "";
    #index = 0;

    constructor(szuloElem, lista, index)
    {

        this.#szuloElem = szuloElem
        this.#lista = lista
        this.#index = index;
        
        this.megjelenit()
        this.#gombElem = document.querySelector(".mezo:last-child");

        this.esemenykezelo()
    }

    megjelenit()
    {
        let html =  `<div class="mezo">
                        ${this.#lista[this.#index]}
                     </div>`


        this.#szuloElem.insertAdjacentHTML("beforeend", html);
    }

    esemenykezelo()
    {
        this.#gombElem.addEventListener("click", ()=> {
            //console.log("Katt")
            let esemeny = new CustomEvent("katt", {detail:this.#index})
            window.dispatchEvent(esemeny)
        })
    }
}