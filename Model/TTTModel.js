export default class TTTModel
{
    #ticTacLista = [" "," "," ",
                    " "," "," ",
                    " "," "," ",
    ];

    #allapot = 1; // 1- X, 0 - O
    #vegeVanE = 0; // 0 - nincs nyertes, 1- X nyert, 2 - O nyert, 3 - döntetlen

    getLista()
    {
        return [...this.#ticTacLista]
    }

    getAllapot()
    {
        return this.#allapot;
    }

    setAllapot(elemIndex)
    {
        if(this.#allapot == 1)
        {
            this.#ticTacLista[elemIndex] = "X"
            this.#allapot = 0
        }
        else
        {
            this.#ticTacLista[elemIndex] = "O"
            this.#allapot = 1
        }
        console.log("Allapot: ", this.#allapot, "következik")

    }

    ujraindit()
    {
      this.#ticTacLista = [ " "," "," ",
                            " "," "," ",
                            " "," "," ",
            ];
    }

    getVegeVanE()
    {
        /* Vége van: HA
            - minden hely betelt -> döntetlen
            - 3 sor, vagy 3 oszlop X vagy _
            - 2 átló bármelyike X vagy _
        */

        for (let i = 0; i < this.#ticTacLista.length; i++) 
        {
            if((this.#ticTacLista[0] == "X" && this.#ticTacLista[1] == "X" && this.#ticTacLista[2] == "X") || 
            (this.#ticTacLista[3] == "X" && this.#ticTacLista[4] == "X" && this.#ticTacLista[5] == "X") ||
            (this.#ticTacLista[6] == "X" && this.#ticTacLista[7] == "X" && this.#ticTacLista[8] == "X"))        
            {
                this.#vegeVanE = 1;
                return 1;
            }
            if((this.#ticTacLista[0] == "O" && this.#ticTacLista[1] == "O" && this.#ticTacLista[2] == "O") || 
            (this.#ticTacLista[3] == "O" && this.#ticTacLista[4] == "O" && this.#ticTacLista[5] == "O") ||
            (this.#ticTacLista[6] == "O" && this.#ticTacLista[7] == "O" && this.#ticTacLista[8] == "O"))        
            {
                this.#vegeVanE = 2;
                return 2;
            }    

            if((this.#ticTacLista[0] == "X" && this.#ticTacLista[3] == "X" && this.#ticTacLista[6] == "X") || 
            (this.#ticTacLista[1] == "X" && this.#ticTacLista[4] == "X" && this.#ticTacLista[7] == "X") ||
            (this.#ticTacLista[2] == "X" && this.#ticTacLista[5] == "X" && this.#ticTacLista[8] == "X"))        
            {
                this.#vegeVanE = 1;
                return 1;
            }
            if((this.#ticTacLista[0] == "O" && this.#ticTacLista[3] == "O" && this.#ticTacLista[6] == "O") || 
            (this.#ticTacLista[1] == "O" && this.#ticTacLista[4] == "O" && this.#ticTacLista[7] == "O") ||
            (this.#ticTacLista[2] == "O" && this.#ticTacLista[5] == "O" && this.#ticTacLista[8] == "O"))        
            {
                this.#vegeVanE = 2;
                return 2;
            }    

            if((this.#ticTacLista[0] == "X" && this.#ticTacLista[4] == "X" && this.#ticTacLista[8] == "X") || 
            (this.#ticTacLista[2] == "X" && this.#ticTacLista[4] == "X" && this.#ticTacLista[6] == "X"))        
            {
                this.#vegeVanE = 1;
                return 1;
            }
            if((this.#ticTacLista[0] == "O" && this.#ticTacLista[4] == "O" && this.#ticTacLista[8] == "O") || 
            (this.#ticTacLista[2] == "O" && this.#ticTacLista[4] == "O" && this.#ticTacLista[6] == "O"))        
            {
                this.#vegeVanE = 2;
                return 2;
            }    

            if(this.#ticTacLista.every(elem => elem !== " ")) 
            {
                this.#vegeVanE = 3;
                return 3;
            }

            this.#vegeVanE = 0;
            return 0;  
            
        }
            
    }
}