export default class TTTJatekosNevView 
{
    #szuloElem;
    #playerXInput;
    #playerOInput;

    constructor(szuloElem) 
    {
        this.#szuloElem = szuloElem;
        this.megjelenit();

        this.#playerXInput = document.getElementById("playerX");
        this.#playerOInput = document.getElementById("playerO");
    }

    megjelenit() 
    {
        let html = `
            <div class="nevek">
                <label>X: <input type="text" id="playerX" placeholder="X játékos neve"></label>
                <label>O: <input type="text" id="playerO" placeholder="O játékos neve"></label>
            </div>
        `;
        this.#szuloElem.insertAdjacentHTML("afterbegin", html);
    }

    getXjatekosNeve() 
    {
        return this.#playerXInput.value;
    }

    getOjatekosNeve() 
    {
        return this.#playerOInput.value;
    }
}
