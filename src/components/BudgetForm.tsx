import { useMemo, useState,type ChangeEvent , type FormEvent} from 'react'
import { useBudget } from '../hooks/useBudget';

export default function BudgetForm() {
    const {dispatch} = useBudget();
    const [budget, setBudget] = useState(0);
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setBudget(+e.target.value)
    }

    const isValid = useMemo(() =>{
        return isNaN(budget) || budget < 0;
    },[budget]) 

    const handleSubmit = (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        dispatch({type:'add-budget', payload:{budget}})
    }

  return (
    <form className='space-y-5' onSubmit={handleSubmit}>
        <div className='flex flex-col space-y-5'>
            <label htmlFor="budget" className='text-4xl text-blue-600 font-bold text-center'>
                Definir presupuesto 
            </label>
        <input
            type='number'
            className='w-full bg-white border border-gray-200 p-2'
            placeholder='define tu presupuesto'
            name='budget'
            value={budget}
            onChange={e => handleChange(e)}
            />
        </div>

        <input disabled={isValid} type="submit" value='definir presupuesto' className='bg-blue-600 hover:bg-blue-700 cursor-pointer w-full p-2 text-white font-bold uppercase disabled:opacity-40'/>
    </form>
  )
}
