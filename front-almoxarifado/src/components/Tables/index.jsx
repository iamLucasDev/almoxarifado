
import {PostForm } from '../PostForm'
import { useGet } from '../../hooks/UseGet'; 
import './tables.css'

export function Tables(){

    const { Deposit,Materials,Movement,    
            isLoadingDeposit,isLoadingMaterials,isLoadingMovement,
            errorDeposit,errorMaterials,errorMovement, 
            refetchDeposit,refetchMaterials, refetchMovement} =  useGet();

            
        return (
            <>

                <section>
                    <h2>Tabela Deposito</h2>
                    {isLoadingDeposit && <p className='loading'>Carregando tabela deposito ...</p>}

                       {errorDeposit && (
                        <div className='errorTable'>
                            <h3>Não foi possível carregar as tabelas.</h3>
                            <p>Verifique sua conexão com o servidor e tente novamente.</p>
                            <p className="requestError">Erro na requisição</p>
                            <button type="button" className="btn" onClick={refetchDeposit}>Atualizar</button>
         
                     </div>)}
                
                   {!isLoadingDeposit && !errorDeposit && (
                    <table className='Table'>
                        <tbody>
                            <tr>
                                <th className='	table-header'>Nome deposito</th>
                                <th className='	table-header'>Codigo deposito</th>
                            </tr>
                        </tbody>

                        <tbody>
                            {Deposit.map((obj) => (
                                <tr key={obj.codDeposito}>
                                    <td className='table-cell'>{obj.nome}</td>
                                    <td className='table-cell'>{obj.codDeposito}</td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
                   )}
                </section>

                <section>
                    <h2>Tabela Material</h2>

                       {isLoadingMaterials && <p className='loading'>Carregando tabela material ...</p>}

                       {errorMaterials && (
                        <div className='errorTable'>
                            <h3>Não foi possível carregar as tabelas.</h3>
                            <p>Verifique sua conexão com o servidor e tente novamente.</p>
                            <p className="requestError">Erro na requisição</p>
                            <button type="button" className="btn" onClick={refetchMaterials}>Atualizar</button>
         
                     </div>)}

                 {!isLoadingMaterials && !errorMaterials && (
                    <table className='Table'>
                        <tbody>
                            <tr>
                                <th className='	table-header'>Nome material</th>
                                <th className='	table-header'>Codigo material</th>
                                <th className='	table-header'>Unidade de Medida</th>
                            </tr>

                        </tbody>
                        <tbody>

                            {Materials.map((obj) => (
                                <tr key={obj.codMaterial}>
                                    <td className='table-cell'>{obj.nomeMaterial}</td>
                                    <td className='table-cell'>{obj.codMaterial}</td>
                                    <td className='table-cell'>{obj.unidadeMedida}</td>
                                </tr> 
                            ))}

                        </tbody>
                    </table>
               )}
                </section>

                <section>


                 <h2>Movimentações</h2>
                    
                 {isLoadingMovement && <p className='loading'>Carregando tabela movimentacões ...</p>}

                       {errorMovement && (
                        <div className='errorTable'>
                            <h3>Não foi possível carregar as tabelas.</h3>
                            <p>Verifique sua conexão com o servidor e tente novamente.</p>
                            <p className="requestError">Erro na requisição</p>
                            <button type="button" className="btn" onClick={refetchMovement}>Atualizar</button>
         
                     </div>)}

               {!isLoadingMovement && !errorMovement && (
                    <table className='Table-movement'>
                        <tbody>
                            <tr>
                                <th className='	table-header'>Id</th>
                                <th className='	table-header'>Codigo material</th>
                                <th className='	table-header'>Codigo deposito</th>
                                <th className='	table-header'>Tipo Moviemntação</th>
                                <th className='	table-header'>Quantidade Movimentação</th>
                                <th className='	table-header'>Data/hora</th>
                                <th className='	table-header'>Estoque</th>
                            </tr>
                        </tbody>

                        <tbody>

                            {Movement.map((obj) => (
                                <tr key={obj.idMovimentacao}>
                                    <td className='table-cell '>{obj.idMovimentacao}</td>
                                    <td className='table-cell '>{obj.estoque.material.codMaterial}</td>
                                    <td className='table-cell'>{obj.estoque.deposito.codDeposito}</td>
                                    <td className='table-cell  movement-type'style={{color: obj.tipoMovimentacao === "ENTRADA" ? "green": "red"}}> {obj.tipoMovimentacao}</td>
                                    <td className='table-cell '>{obj.qtdMovimentacao}</td>
                                    <td className='table-cell '>{new Date(obj.dataHora).toLocaleString('pt-BR')}</td>
                                    <td className='table-cell '>{obj.estoque.qtdEstoque}</td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
               )}
                    <PostForm/>
                </section>
            </>
        )
               
}