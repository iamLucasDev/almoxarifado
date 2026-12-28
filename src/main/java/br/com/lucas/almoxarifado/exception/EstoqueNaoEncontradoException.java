package br.com.lucas.almoxarifado.exception;

public class EstoqueNaoEncontradoException extends RuntimeException {
    public EstoqueNaoEncontradoException(String mensagem) {
        super(mensagem);
    }
}