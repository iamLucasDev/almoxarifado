import { createContext, useState } from 'react';

export const MovementContext = createContext(null);

export function MovementProvider({ children }) {
    
    const [material, setMaterial] = useState('');
    const [deposit, setDeposit] = useState('');
    const [type, setType] = useState('');
    const [quantity, setQuantity] = useState('');
    const [date, setDate] = useState('');

    return (
        <MovementContext.Provider value={{
            material, setMaterial,
            deposit, setDeposit,
            type, setType,
            quantity, setQuantity,
            date, setDate
        }}>
            {children}
        </MovementContext.Provider>
    );
}