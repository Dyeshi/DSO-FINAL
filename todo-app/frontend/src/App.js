import { useEffect, useState } from 'react';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  const fetchTodos = () => fetch(`${API}/todos`).then(r => r.json()).then(setTodos);

  useEffect(() => { fetchTodos(); }, []);

  const addTodo = async () => {
    if (!task.trim()) return;
    await fetch(`${API}/todos`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ task }) });
    setTask(''); fetchTodos();
  };

  const toggleTodo = async (id, done) => {
    await fetch(`${API}/todos/${id}`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ done: !done }) });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API}/todos/${id}`, { method: 'DELETE' });
    fetchTodos();
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>To-Do List</h1>
      <div style={{ display: 'flex', gap: 8 }}>
        <input value={task} onChange={e => setTask(e.target.value)} placeholder="New task..." style={{ flex: 1, padding: 8 }} />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul style={{ marginTop: 20, padding: 0 }}>
        {todos.map(t => (
          <li key={t.id} style={{ display:'flex', gap:8, alignItems:'center', padding:'8px 0', borderBottom:'1px solid #eee' }}>
            <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id, t.done)} />
            <span style={{ flex:1, textDecoration: t.done ? 'line-through' : 'none' }}>{t.task}</span>
            <button onClick={() => deleteTodo(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;