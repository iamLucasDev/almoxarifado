package br.com.lucas.almoxarifado.service;


import br.com.lucas.almoxarifado.entity.Estoque;
import br.com.lucas.almoxarifado.entity.EstoqueId;
import br.com.lucas.almoxarifado.entity.Movimentacao;
import br.com.lucas.almoxarifado.exception.EstoqueNaoEncontradoException;
import br.com.lucas.almoxarifado.exception.MovimentacaoInvalidaException;
import br.com.lucas.almoxarifado.repository.EstoqueRepository;
import br.com.lucas.almoxarifado.repository.MovimentacaoRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.springframework.data.jpa.domain.AbstractPersistable_.id;

@ExtendWith(MockitoExtension.class)
class MovimentacaoServiceTest {

    @Mock
    private MovimentacaoRepository movimentacaoRepository;
    @Mock
    private EstoqueRepository estoqueRepository;

    @InjectMocks
    private MovimentacaoService movimentacaoService;


    private static final EstoqueId ID = new EstoqueId("M-100", "D-01");

    private Estoque criarEstoque(int saldo) {
        Estoque estoque = new Estoque();
        estoque.setEstoqueId(ID);
        estoque.setQtdEstoque(saldo);
        return estoque;
    }

    private Movimentacao criarMovimentacao(Estoque estoque, String tipo, int quantidade) {
        Movimentacao movimentacao = new Movimentacao();
        movimentacao.setEstoque(estoque);
        movimentacao.setTipoMovimentacao(tipo);
        movimentacao.setQtdMovimentacao(quantidade);
        return movimentacao;
    }


    @Test
    @DisplayName("Deve aumentar o saldo e salvar movimentação")
    void deveAumentarSaldoSalvarMovimentacao(){

        //arrange
        Estoque estoque = criarEstoque(10);
        Movimentacao movimentacao = criarMovimentacao(estoque,"ENTRADA",5);
        when(estoqueRepository.findById(ID)).thenReturn(Optional.of(estoque));

        // Act
        movimentacaoService.registrarMovimentacao(movimentacao);


        // Assert
        assertEquals(15, estoque.getQtdEstoque());
        verify(estoqueRepository).save(estoque);
        verify(movimentacaoRepository).save(movimentacao);

    }

    @Test
    @DisplayName("Deve diminuir o saldo")
    void deveDiminuirSaldo(){


        //arrange
        Estoque estoque = criarEstoque(20);
        Movimentacao movimentacao = criarMovimentacao(estoque,"SAIDA",5);
        when(estoqueRepository.findById(ID)).thenReturn(Optional.of(estoque));

        // Act
        movimentacaoService.registrarMovimentacao(movimentacao);


        // Assert
        assertEquals(15, estoque.getQtdEstoque());
        verify(estoqueRepository).save(estoque);
        verify(movimentacaoRepository).save(movimentacao);


    }

    @Test
    @DisplayName("Lançar erro quando a saida for maior que o saldo")
    void lancarErroQuandoSaidaMaiorQueSaldo() {

        //arrange

        Estoque estoque = criarEstoque(10);
        Movimentacao movimentacao = criarMovimentacao(estoque,"SAIDA",16);
        when(estoqueRepository.findById(ID)).thenReturn(Optional.of(estoque));


        // Assert +   Act
        ResponseStatusException e = assertThrows(ResponseStatusException.class, () ->  movimentacaoService.registrarMovimentacao(movimentacao));
        assertEquals(HttpStatus.BAD_REQUEST, e.getStatusCode());
        assertEquals(10, estoque.getQtdEstoque());
        verify(movimentacaoRepository, never()).save(any());

    }

    @Test
    @DisplayName("Lançar erro quando estoque for inexistente")
    void lancarErroQuandoEstoqueForInexistente(){

        //arrange

        Estoque estoque = criarEstoque(0);
        Movimentacao movimentacao = criarMovimentacao(estoque,"ENTRADA",6);
        when(estoqueRepository.findById(ID)).thenReturn(Optional.empty());


        // Assert +   Act
        EstoqueNaoEncontradoException e = assertThrows(EstoqueNaoEncontradoException.class, () ->  movimentacaoService.registrarMovimentacao(movimentacao));
        assertEquals("Estoque não encontrado para o material e depósito informados.", e.getMessage());
        verify(estoqueRepository, never()).save(any());
        verify(movimentacaoRepository, never()).save(any());

    }


    @Test
    @DisplayName("Lançar erro quando a quantidade for invalida")
    void lancarErroQuandoAQuantidadeForInvalida(){

        //arrange

        Estoque estoque = criarEstoque(0);
        Movimentacao movimentacao = criarMovimentacao(estoque,"SAIDA",-1);


        // Assert +   Act
        MovimentacaoInvalidaException e = assertThrows(MovimentacaoInvalidaException.class, () ->  movimentacaoService.registrarMovimentacao(movimentacao));
        assertEquals("A quantidade da movimentação deve ser maior que zero.", e.getMessage());
        verify(estoqueRepository, never()).save(any());
        verify(movimentacaoRepository, never()).save(any());

    }


    @Test
    @DisplayName("Lançar erro quando o tipo for invalido")
    void lancarErroQuandoOTipoForInvalido(){

        //arrange

        Estoque estoque = criarEstoque(10);
        Movimentacao movimentacao = criarMovimentacao(estoque,"INVALIDO",10);
        when(estoqueRepository.findById(ID)).thenReturn(Optional.of(estoque));

        // Assert +   Act
        MovimentacaoInvalidaException e = assertThrows(MovimentacaoInvalidaException.class, () ->  movimentacaoService.registrarMovimentacao(movimentacao));
        assertEquals("Tipo de Movimentação Invalida", e.getMessage());
        verify(estoqueRepository, never()).save(any());
        verify(movimentacaoRepository, never()).save(any());

    }





}