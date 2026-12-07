import {MovementContext} from '../context/MovementContext';
import { useContext } from 'react';

export const useMovementContext = ()=>{
     
    const context = useContext(MovementContext);

    if(!context){
      throw new Error("Contexto não encontrado");
    }

    return context;
}