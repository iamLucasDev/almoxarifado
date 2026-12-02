export async function  getDeposit() {
    try {
        const response = await fetch("http://localhost:8080/deposito");

        if (!response.ok) {
            throw new Error("Erro ao buscar depósitos");
        }

        return await response.json();

    } catch (erro) {
        console.error("Ocorreu um erro:", erro.message);
        throw erro;
    }
}