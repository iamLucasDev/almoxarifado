

   export async function getMovements() {
       
        try{
           const response =   await fetch ('http://localhost:8080/movimentacoes')

         if (response.ok === false) {
         throw new Error("Erro ao buscar a movimentação");
         }
          return await response.json();
      
        }catch(erro){
          console.log("Ocorreu um erro:", erro.message);
          throw erro;
        }
    }