package br.com.lucas.almoxarifado.exception;



    public class MovimentacaoInvalidaException  extends RuntimeException {
        public MovimentacaoInvalidaException(String mensagem) {
            super(mensagem);
        }
    }

