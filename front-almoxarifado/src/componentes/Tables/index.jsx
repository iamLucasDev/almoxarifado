
import {PostForm } from '../PostForm'
import {useGet} from '../../hooks/useGet'
import './tables.css'

export function Tables(){

    const { Deposit,Materials,Movement,    
            isLoadingDeposit,isLoadingMaterials,isLoadingMovement,
            errorDeposit,errorMaterials,errorMovement, 
            refetchDeposit,refetchMaterials, refetchMovement} =  useGet();


    const isLoading =  isLoadingDeposit|| isLoadingMaterials || isLoadingMovement;
    const error = errorDeposit || errorMaterials || errorMovement;

    function refresh() {
    refetchDeposit();
    refetchMaterials();
    refetchMovement();
    }
    
            
        return (
            <>

               {isLoading && <h1 className='loading'>Carregando tabelas ...</h1>}

               
                    {error && (
                     <div className='errorTable'>
                            <h3>Não foi possível carregar as tabelas.</h3>
                            <p>Verifique sua conexão com o servidor e tente novamente.</p>
                            <p className="requestError">Erro na requisição</p>
                            <button type="submit" className="btn" onClick={refresh}>Atualizar</button>
         
                     </div>
                    )}

                <section>
        
                
                
                   {!isLoading && !error && (
                    <>
                     <h2>Tabela Deposito</h2>
                    <table className='Tabela-deposito'>
                        <tbody>
                            <tr>
                                <th className='th-principal'>Nome deposito</th>
                                <th className='th-principal'>Codigo deposito</th>
                            </tr>
                        </tbody>

                        <tbody>
                            {Deposit.map((obj) => (
                                <tr key={obj.codDeposito}>
                                    <td className='td-dados'>{obj.nome}</td>
                                    <td className='td-dados'>{obj.codDeposito}</td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
                    </>
                   )}
                </section>

                <section>
                 {!isLoading && !error && (
                <> 
                   <h2>Tabela Material</h2>

                    <table className='Tabela-material'>
                        <tbody>
                            <tr>
                                <th className='th-principal'>Nome material</th>
                                <th className='th-principal'>Codigo material</th>
                                <th className='th-principal'>Unidade de Medida</th>
                            </tr>

                        </tbody>
                        <tbody>

                            {Materials.map((obj) => (
                                <tr key={obj.codMaterial}>
                                    <td className='td-dados'>{obj.nomeMaterial}</td>
                                    <td className='td-dados'>{obj.codMaterial}</td>
                                    <td className='td-dados'>{obj.unidadeMedida}</td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
                 </>
               )}
                </section>

                <section>

               {!isLoading && !error && (
                <> 
                 <h2>Movimentaçoes</h2>
                    <table className='Tabela-movimentacoes'>
                        <tbody>
                            <tr>
                                <th className='th-principal'>Id</th>
                                <th className='th-principal'>Codigo material</th>
                                <th className='th-principal'>Codigo deposito</th>
                                <th className='th-principal'>Tipo Moviemntação</th>
                                <th className='th-principal'>Quantidade Movimentação</th>
                                <th className='th-principal'>Data/hora</th>
                                <th className='th-principal'>Estoque</th>
                            </tr>
                        </tbody>

                        <tbody>

                            {Movement.map((obj) => (
                                <tr key={obj.idMovimentacao}>
                                    <td className='td-dados'>{obj.idMovimentacao}</td>
                                    <td className='td-dados'>{obj.estoque.material.codMaterial}</td>
                                    <td className='td-dados'>{obj.estoque.deposito.codDeposito}</td>
                                    <td className='td-dados td-dados-tipo'style={{color: obj.tipoMovimentacao === "Entrada" ? "green": "red"}}> {obj.tipoMovimentacao}</td>
                                    <td className='td-dados'>{obj.qtdMovimentacao}</td>
                                    <td className='td-dados'>{new Date(obj.dataHora).toLocaleString('pt-BR')}</td>
                                    <td className='td-dados'>{obj.estoque.qtdEstoque}</td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
                </>
               )}
                    <PostForm/>
                </section>
            </>
        )
               
}