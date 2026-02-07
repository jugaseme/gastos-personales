import './App.css'
import { useState, useEffect } from 'react'
function App() {


  const [expenses, setExpenses] = useState([])
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")


  const handleAddExpense = () => {
  if (description.trim() === "" || amount === "") return

  const expense = {
    description,
    amount: Number(amount)
  }

  setExpenses(prev => [...prev, expense])
  setDescription("")
  setAmount("")
  console.log(expenses, description, amount)


}

const total = expenses.reduce((acc, expense) => acc + expense.amount, 0,)
const limpiar = () => {
  setExpenses([])
}

  return (
    <>
     <h1>Gastos Personales</h1>

     <input 
     type="text"
     value = {description}
     placeholder='descripcion'
     onChange={(e) => setDescription(e.target.value)}
     />

    <input
     type="number"
     value = {amount}
     placeholder='monto'
     onChange={(e) => setAmount(e.target.value)}
     />
     <button onClick={handleAddExpense}>agragar gasto</button>
      <button onClick={limpiar}>limpiar gastos</button>
     <ul>
      {expenses.map((expense, index) => (
        <li key={index}>{expense.description}: ${expense.amount}</li>
      ))}
     </ul>
    <h2>Total: ${total.toLocaleString("es-CO")}</h2>
    </>
  )
}

export default App
