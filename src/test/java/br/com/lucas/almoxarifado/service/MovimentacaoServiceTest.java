package br.com.lucas.almoxarifado.service;


import br.com.lucas.almoxarifado.entity.Estoque;
import br.com.lucas.almoxarifado.entity.EstoqueId;
import br.com.lucas.almoxarifado.entity.Movimentacao;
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

@ExtendWith(MockitoExtension.class)
class MovimentacaoServiceTest {

    @Mock
    private MovimentacaoRepository movimentacaoRepository;
    @Mock
    private EstoqueRepository estoqueRepository;

    @InjectMocks
    private MovimentacaoService movimentacaoService;


    @Test
    @DisplayName("Deve aumentar o saldo e salvar movimentação")
    void deveAumentarSaldoSalvarMovimentacao(){

        //arrange
        EstoqueId id = new EstoqueId("M-100", "D-01");

        Estoque estoque = new Estoque();
        estoque.setEstoqueId(id);
        estoque.setQtdEstoque(10);

        Movimentacao movimentacao = new Movimentacao();
        movimentacao.setEstoque(estoque);
        movimentacao.setTipoMovimentacao("ENTRADA");
        movimentacao.setQtdMovimentacao(5);
        when(estoqueRepository.findById(id)).thenReturn(Optional.of(estoque));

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
        EstoqueId id = new EstoqueId("M-100", "D-01");

        Estoque estoque = new Estoque();
        estoque.setEstoqueId(id);
        estoque.setQtdEstoque(10);

        Movimentacao movimentacao = new Movimentacao();
        movimentacao.setEstoque(estoque);
        movimentacao.setTipoMovimentacao("SAIDA");
        movimentacao.setQtdMovimentacao(5);
        when(estoqueRepository.findById(id)).thenReturn(Optional.of(estoque));

        // Act
        movimentacaoService.registrarMovimentacao(movimentacao);


        // Assert
        assertEquals(5, estoque.getQtdEstoque());
        verify(estoqueRepository).save(estoque);
        verify(movimentacaoRepository).save(movimentacao);


    }

    @Test
    @DisplayName("Lançar erro quando a saida for maior que o saldo")
    void lancarErroQuandoSaidaMaiorQueSaldo() {

        //arrange
        EstoqueId id = new EstoqueId("M-100", "D-01");

        Estoque estoque = new Estoque();
        estoque.setEstoqueId(id);
        estoque.setQtdEstoque(10);

        Movimentacao movimentacao = new Movimentacao();
        movimentacao.setEstoque(estoque);
        movimentacao.setTipoMovimentacao("Saida");
        movimentacao.setQtdMovimentacao(16);
        when(estoqueRepository.findById(id)).thenReturn(Optional.of(estoque));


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
        EstoqueId id = new EstoqueId("M-100", "D-01");

        Estoque estoque = new Estoque();
        estoque.setEstoqueId(id);
        estoque.setQtdEstoque(0);

        Movimentacao movimentacao = new Movimentacao();
        movimentacao.setEstoque(estoque);
        movimentacao.setTipoMovimentacao("ENTRADA");
        movimentacao.setQtdMovimentacao(6);
        when(estoqueRepository.findById(id)).thenReturn(Optional.empty());


        // Assert +   Act
        IllegalArgumentException e = assertThrows(IllegalArgumentException.class, () ->  movimentacaoService.registrarMovimentacao(movimentacao));
        assertEquals("Estoque não encontrado para o material e depósito informados.", e.getMessage());
        verify(estoqueRepository, never()).save(any());
        verify(movimentacaoRepository, never()).save(any());

    }


    @Test
    @DisplayName("Lançar erro quando a quantidade for invalida")
    void lancarErroQuandoAQuantidadeForInvalida(){

        //arrange
        EstoqueId id = new EstoqueId("M-100", "D-01");

        Estoque estoque = new Estoque();
        estoque.setEstoqueId(id);
        estoque.setQtdEstoque(0);

        Movimentacao movimentacao = new Movimentacao();
        movimentacao.setEstoque(estoque);
        movimentacao.setTipoMovimentacao("ENTRADA");
        movimentacao.setQtdMovimentacao(0);


        // Assert +   Act
        IllegalArgumentException e = assertThrows(IllegalArgumentException.class, () ->  movimentacaoService.registrarMovimentacao(movimentacao));
        assertEquals("A quantidade da movimentação deve ser maior que zero.", e.getMessage());
        verify(estoqueRepository, never()).save(any());
        verify(movimentacaoRepository, never()).save(any());

    }


    @Test
    @DisplayName("Lançar erro quando o tipo for invalido")
    void lancarErroQuandoOTipoForInvalido(){

        //arrange
        EstoqueId id = new EstoqueId("M-100", "D-01");

        Estoque estoque = new Estoque();
        estoque.setEstoqueId(id);
        estoque.setQtdEstoque(10);

        Movimentacao movimentacao = new Movimentacao();
        movimentacao.setEstoque(estoque);
        movimentacao.setTipoMovimentacao("Eccc");
        movimentacao.setQtdMovimentacao(10);
        when(estoqueRepository.findById(id)).thenReturn(Optional.of(estoque));



        // Assert +   Act
        IllegalArgumentException e = assertThrows(IllegalArgumentException.class, () ->  movimentacaoService.registrarMovimentacao(movimentacao));
        assertEquals("Tipo de Movimentação Invalida", e.getMessage());
        verify(estoqueRepository, never()).save(any());
        verify(movimentacaoRepository, never()).save(any());

    }





}