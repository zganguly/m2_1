import { useReducer, useState } from 'react'
import { todoReducer, initialState } from './todoReducer'
import './App.css'

function App() {
  const [state, dispatch] = useReducer(todoReducer, initialState)
  const [inputText, setInputText] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (inputText.trim()) {
      dispatch({ type: 'ADD_TODO', payload: inputText.trim() })
      setInputText('')
    }
  }

  const handleToggle = (id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id })
  }

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_TODO', payload: id })
  }

  const handleEditStart = (id, text) => {
    setEditingId(id)
    setEditText(text)
  }

  const handleEditSave = (id) => {
    if (editText.trim()) {
      dispatch({ type: 'EDIT_TODO', payload: { id, text: editText.trim() } })
      setEditingId(null)
      setEditText('')
    }
  }

  const handleEditCancel = () => {
    setEditingId(null)
    setEditText('')
  }

  const filteredTodos = state.todos.filter(todo => {
    const matchesFilter = 
      state.filter === 'all' ||
      (state.filter === 'active' && !todo.completed) ||
      (state.filter === 'completed' && todo.completed)
    
    const matchesSearch = todo.text.toLowerCase().includes(state.searchText.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const activeCount = state.todos.filter(todo => !todo.completed).length
  const completedCount = state.todos.filter(todo => todo.completed).length

  return (
    <div className="app">
      <div className="container">
        <h1>Todo App</h1>
        
        <form onSubmit={handleAdd} className="add-form">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Add a new todo..."
            className="todo-input"
          />
          <button type="submit" className="add-button">Add</button>
        </form>

        <div className="search-section">
          <input
            type="text"
            value={state.searchText}
            onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
            placeholder="Search todos..."
            className="search-input"
          />
        </div>

        <div className="filters">
          <button
            onClick={() => dispatch({ type: 'SET_FILTER', payload: 'all' })}
            className={state.filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          >
            All
          </button>
          <button
            onClick={() => dispatch({ type: 'SET_FILTER', payload: 'active' })}
            className={state.filter === 'active' ? 'filter-btn active' : 'filter-btn'}
          >
            Active
          </button>
          <button
            onClick={() => dispatch({ type: 'SET_FILTER', payload: 'completed' })}
            className={state.filter === 'completed' ? 'filter-btn active' : 'filter-btn'}
          >
            Completed
          </button>
        </div>

        <div className="stats">
          <span>Total: {state.todos.length}</span>
          <span>Active: {activeCount}</span>
          <span>Completed: {completedCount}</span>
        </div>

        <ul className="todo-list">
          {filteredTodos.length === 0 ? (
            <li className="empty-message">No todos found</li>
          ) : (
            filteredTodos.map(todo => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                {editingId === todo.id ? (
                  <div className="edit-mode">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="edit-input"
                      autoFocus
                    />
                    <button
                      onClick={() => handleEditSave(todo.id)}
                      className="save-button"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleEditCancel}
                      className="cancel-button"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => handleToggle(todo.id)}
                      className="todo-checkbox"
                    />
                    <span className="todo-text">{todo.text}</span>
                    <div className="todo-actions">
                      <button
                        onClick={() => handleEditStart(todo.id, todo.text)}
                        className="edit-button"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(todo.id)}
                        className="delete-button"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  )
}

export default App
