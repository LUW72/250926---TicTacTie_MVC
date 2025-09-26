import TTTModel from "../Model/TTTModel.js";
import TTTJatekAllapotView from "../View/TTTJatekAllapotView.js";
import TTTJatekosNevView from "../View/TTTJatekosNevView.js";
import TTTView from "../View/TTTView.js";

export default class TTTController
{
    #szuloElem;
    #lista = [];
    #tttmodel
    #tttview
    #jatekosNevek
    #jatekAdatok

    constructor()
    {
        this.#tttmodel = new TTTModel();
        this.#lista = this.#tttmodel.getLista();

        this.#szuloElem = document.querySelector("article");

        this.#szuloElem.innerHTML = "";

        let headerElem = document.querySelector("header");
        this.#jatekosNevek = new TTTJatekosNevView(headerElem);
        this.#jatekAdatok = new TTTJatekAllapotView(headerElem);

        this.#tttview = new TTTView(this.#lista, this.#szuloElem);

        this.esemenykezelo();
    }

    esemenykezelo()
    {
        window.addEventListener("katt", (event)=>{
            //console.log(event.detail)
            this.#szuloElem.innerHTML = "";

            this.#tttmodel.setAllapot(event.detail);

            this.kovetkezoJatekosKiir()
            
            new TTTView(this.#tttmodel.getLista(), this.#szuloElem);

            this.nyertesCheck()            
        });
    }

    kovetkezoJatekosKiir()
    {
        if(this.#tttmodel.getAllapot() === 1)
        {
            // X játékos
            this.#jatekAdatok.frissit(this.#jatekosNevek.getXjatekosNeve() + " következik (X)")
        }
        else
        {
            // O játékos
            this.#jatekAdatok.frissit(this.#jatekosNevek.getOjatekosNeve() + " következik (O)")
        }
    }

    nyertesCheck()
    {
        switch (this.#tttmodel.getVegeVanE()) 
        {
            case 1:
                console.log("X nyert")
                this.#jatekAdatok.frissit(this.#jatekosNevek.getXjatekosNeve() + " nyert! (X)")
                    
                setTimeout(() => this.jatekterUjra(), 3000);
                break;            
            case 2:
                console.log("Y nyert")
                this.#jatekAdatok.frissit(this.#jatekosNevek.getOjatekosNeve() + " nyert! (O)")
                setTimeout(() => this.jatekterUjra(), 3000);
                break;                
            case 3:
                console.log("Döntetlen")
                this.#jatekAdatok.frissit("Az állás döntetlen!")
                setTimeout(() => this.jatekterUjra(), 3000);
                break;                    
        }
    }

    jatekterUjra()
    {
        this.#szuloElem.innerHTML = "";
        this.#tttmodel.ujraindit()
        new TTTView(this.#lista, this.#szuloElem);
    }

}