  export  async function  getMaterials() {
    
      try{
          const response =   await fetch ('http://localhost:8080/materiais')

       if (response.ok === false) {
       throw new Error("Erro ao buscar Materiai");
       }
         return  await response.json();

      }catch(erro){
        console.log("Ocorreu um erro:", erro.message);
        throw erro;
      }
  }