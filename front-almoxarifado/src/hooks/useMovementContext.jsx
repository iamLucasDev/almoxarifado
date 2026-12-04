import {MovementContext} from '../context/MovementContext';
import { useContext } from 'react';

export const useMovementContext = ()=>{
     
    const context = useContext(MovementContext);

    if(!context){
        console.log("Contexto não encontrado");
    }

    return context;
}