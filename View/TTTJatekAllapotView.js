export default class TTTJatekAllapotView 
{
    #szuloElem;
    #allapotElem;

    constructor(szuloElem) 
    {
        this.#szuloElem = szuloElem;
        this.megjelenit();
    }

    megjelenit() 
    {
        let html = `<div class="jatekAllapot"></div>`;

        this.#szuloElem.insertAdjacentHTML("beforeend", html);
        this.#allapotElem = this.#szuloElem.querySelector(".jatekAllapot");
    }

    frissit(szoveg) 
    {
        this.#allapotElem.innerText = szoveg;
    }
}
