import {usePost} from '../../hooks/usePost'
import { useGet } from '../../hooks/UseGet';  
import { useMovementContext } from '../../hooks/useMovementContext'
import './form.css'


export function PostForm() {

const {mutation} = usePost();
const {setMaterial,material,setDeposit,deposit,setQuantity,quantity,setType,type,setDate,date} = useMovementContext();

const { isLoadingDeposit,isLoadingMaterials, isLoadingMovement, errorDeposit,errorMaterials, errorMovement,Deposit,Materials} = useGet();

const isLoading =  isLoadingDeposit || isLoadingMaterials || isLoadingMovement;

const error =  errorDeposit || errorMaterials || errorMovement;

  const movementData = {

    "qtdMovimentacao": quantity,
    "dataHora": date,
    "tipoMovimentacao": type,
    "estoque": {
      "estoqueId": {
        "codMaterial": material,
        "codDeposito": deposit
      }
    }
  }

  function resetForm(){
    setMaterial('');
    setDeposit('');
    setDate('');
    setQuantity('');
    setType('');
  }

function Send(e){
    e.preventDefault();
    mutation.mutate(movementData,{onSuccess:resetForm})
  }
  
  return (
    <div>
      <form onSubmit={Send} method='post' className='form-Movement'>
        <h3>Formulário movimentacões</h3>
        <fieldset className='filedset-movement'>
          <label>Código material</label>
          <select id="idMaterial" name="idMaterial" value={material} onChange={(evento) => setMaterial(evento.target.value)}>
            <option value="" disabled>Escolha uma opção</option>
           {Materials.map((m)=>(
              <option key={m.codMaterial} value={m.codMaterial}>
                {m.codMaterial} - {m.nomeMaterial}
              </option>
            ))}
          </select>

          <label>Código estoque</label>
          <select id="idDeposit" name="idDeposit" value={deposit} onChange={(evento) => setDeposit(evento.target.value)}>
            <option value="" disabled>Escolha uma opção</option>
              {Deposit.map((d)=>(
              <option key={d.codDeposito} value={d.codDeposito}>
                {d.codDeposito} - {d.nome}
              </option>
            ))}
            
          </select>

          <label>Tipo de Movimentação</label>
          <select id="idType" name="idType" value={type} onChange={(evento) => setType(evento.target.value)}>
            <option value="" disabled>Escolha uma opção</option>
            <option value="ENTRADA" className='Prohibited'>Entrada</option>
            <option value="SAIDA" className='exit'>Saida</option>
          </select>

          <label>Quantidade:</label>
          <input type="number" name="quantity" id="quantity" placeholder='quantidade de movimentação' value={quantity} onChange={(evento) => setQuantity(evento.target.value)} />

          <label>Data e hora da Movimentação</label>
          <input type='datetime-local'
            name="date" id="date" value={date} onChange={(evento) => setDate(evento.target.value)} />

          {isLoading && <button type="submit" className="btn-wait" disabled>Aguarde...</button>}
           
          {!error && !isLoading && <button type="submit" className="btn" disabled={mutation.isPending}> {mutation.isPending ? 'Registrando...' : 'Registrar'}</button>}

          {error && !isLoading && <button type="submit" className="btn-error" disabled>Cadastro indisponível</button>}
        </fieldset>

      </form>
    </div>
  )


}
