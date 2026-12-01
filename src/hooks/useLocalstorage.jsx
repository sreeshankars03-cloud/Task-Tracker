import { useState } from 'react'

function useLocalStorage(key, initialValue) {
    
    const[value,setValue]=useState(() =>{
        try {
          const storedValue = localStorage.getItem(key)
        return storedValue  ? JSON.parse(storedValue) : initialValue  
        } catch (error) {
            console.error(error)
            return initialValue
        }
    })
    useEffect(sideEffect,{key,value})
    const sideEffect = () => {
        try{localStorage.setItem(key, JSON.stringify(value))
        } catch (error) {
            console.error(error)
        }
    return {value,setValue}
    }
}