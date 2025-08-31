import { useEffect, useState } from 'react';

import { categories } from '../data/categories';
import 'react-date-picker/dist/DatePicker.css';
import 'react-calendar/dist/Calendar.css';
import DatePicker from 'react-date-picker';
import type { DraftExpense, Value } from '../types';
import ErrorMessage from './ErrorMessage';
import { useBudget } from '../hooks/useBudget';

const [expense, setExpense] = useState<DraftExpense>({
  expenseName: '',
  amount: 0,
  category: 'string',
  date: new Date(),
});

const [error, setError] = useState('');
const [previousAmount, setPreviousAmount] = useState(0);
const { dispatch, state, remainingBudget } = useBudget();

useEffect(() => {
  if (state.editingId) {
    const editingExpense = state.expenses.filter(
      (currentExpense) => currentExpense.id === state.editingId
    )[0];
    setExpense(editingExpense);
    setPreviousAmount(editingExpense.amount);
  }
}, [state.editingId]);

const handleChange = (
  e: React.ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement>
) => {
  const { name, value } = e.target;
  const isAmountField = ['amount'].includes(name);

  setExpense({
    ...expense,
    [name]: isAmountField ? +value : value,
  });
};

const handleChangeDate = (value: Value) => {
  setExpense({
    ...expense,
    date: value,
  });
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (Object.values(expense).includes('')) {
    setError('Todo los campos son obligatorios');
    return;
  }

  if ((expense.amount - previousAmount) > remainingBudget) {
    setError('Este gasto se sale del presupuesto');
    return;
  }

  if (state.editingId) {
    dispatch({
      type: 'update-expense',
      payload: { expense: { id: state.editingId, ...expense } },
    });
  } else {
    dispatch({ type: 'add-expense', payload: { expense } });
  }

  setExpense({
    expenseName: '',
    amount: 0,
    category: 'string',
    date: new Date(),
  });
  setPreviousAmount(0)
};

export default function ExpenseForm() {
  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <legend className="uppercase text-center text-2xl font-black border-b-4 py-2 border-blue-500">
        {state.editingId ? 'Guardar cambios' : 'Nuevo gasto'}
      </legend>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <div className="flex flex-col gap-2">
        <label htmlFor="expenseName" className="text-xl">
          Nombre gasto:
        </label>
        <input
          type="text"
          id="expenseName"
          placeholder="Anade el nombre del gasto"
          className="bg-slate-100 p-2"
          name="expenseName"
          value={expense.expenseName}
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="amount" className="text-xl">
          Cantidad:
        </label>
        <input
          type="number"
          id="amount"
          placeholder="Anade la cantidad del gasto: Ej. 300"
          className="bg-slate-100 p-2"
          name="amount"
          value={expense.amount}
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="category" className="text-xl">
          Categoria:
        </label>
        <select
          id="category"
          aria-placeholder=""
          className="bg-slate-100 p-2"
          name="category"
          value={expense.category}
          onChange={handleChange}
        >
          <option>----Seleccione---</option>
          {categories.map((category) => (
            <option id={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="expenseName" className="text-xl">
          Fecha gasto:
        </label>

        <DatePicker
          className="bg-slate-100 p-2 border-0"
          value={expense.date}
          onChange={handleChangeDate}
        />
      </div>

      <input
        type="submit"
        className="bg-blue-600 cursor-pointer w-full p-2 text-white uppercase font-bold"
        value={state.editingId ? 'Guardar cambios' : 'Registrar gastos'}
      />
    </form>
  );
}
