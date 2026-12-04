import { getDeposit } from '../Apis/DepositApi'
import {getMaterials} from '../Apis/getMaterials'
import { getMovements } from '../Apis/MovementApi'
import {useQuery} from '@tanstack/react-query'


   const queryKeys = {
     materials: ["materials"],
     deposit: ["deposit"],
     movements: ["movements"]
   };


export function useGet(){

    const {
     data: Deposit,
     isLoading : isLoadingDeposit,
     error:  errorDeposit,
     refetch : refetchDeposit
    } = useQuery({
     queryKey: queryKeys.deposit,
     queryFn: getDeposit
    });


    const {
      data: Materials,
      isLoading:  isLoadingMaterials,
      error: errorMaterials,
       refetch : refetchMaterials
     } = useQuery({
      queryKey: queryKeys.materials,
      queryFn: getMaterials
     });
    
    const {
      data: Movement,
      isLoading: isLoadingMovement,
      error:  errorMovement,
      refetch : refetchMovement
     } = useQuery({
      queryKey: queryKeys.movements,
      queryFn: getMovements
     });


  

   
      return {

        Deposit: Deposit ?? [],
        Materials: Materials ?? [],
        Movement: Movement ?? [],

        isLoadingDeposit,
        isLoadingMaterials,
        isLoadingMovement,

        errorDeposit,
        errorMaterials,
        errorMovement,

        refetchDeposit,
        refetchMaterials,
        refetchMovement

        
    };
    
}