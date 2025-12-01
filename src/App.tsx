import { useState} from 'react'
import './App.css'

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [input, setInput] = useState<string>("")
  const [todo, setTodo] = useState<Todo[]>([])

  const addTodo = () => {
    if (!input.trim()) return;

    const item: Todo = {
      id: Date.now(),
      text: input,
      completed: false
    }

    setTodo(prev => [...prev, item])
    setInput("")
  }

  const deleteTodo = (id: number) => {
  setTodo(prev => prev.filter(t => t.id !== id));
};

const toggleTodo = (id: number) => {
  setTodo(prev =>
    prev.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
  );
};

  return (
    <>
      <div className="input-row">
        <input 
          type="text" 
          placeholder="Enter Todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
        />

        <button onClick={addTodo}>Add</button>
      </div>
      
      <ul>
        {todo.map(t => (
        <li key={t.id}>
        <input 
          type="checkbox" 
          checked={t.completed}
          onChange={() => toggleTodo(t.id)}
        />
          <span style={{ textDecoration: t.completed ? "line-through" : "none" }}>
            {t.text}
            </span>
            <button onClick={() => deleteTodo(t.id)}>delete</button>
            </li>
          ))}
      </ul>
    </>
  )
}

export default App
