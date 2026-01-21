const STORAGE_KEY = 'todos';

const loadTodos = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveTodos = (todos) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    console.error('Failed to save todos');
  }
};

const initialState = {
  todos: loadTodos(),
  filter: 'all',
  searchText: ''
};

const todoReducer = (state, action) => {
  let newTodos;

  switch (action.type) {
    case 'ADD_TODO':
      newTodos = [
        ...state.todos,
        {
          id: Date.now(),
          text: action.payload,
          completed: false
        }
      ];
      saveTodos(newTodos);
      return { ...state, todos: newTodos };

    case 'TOGGLE_TODO':
      newTodos = state.todos.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
      saveTodos(newTodos);
      return { ...state, todos: newTodos };

    case 'DELETE_TODO':
      newTodos = state.todos.filter(todo => todo.id !== action.payload);
      saveTodos(newTodos);
      return { ...state, todos: newTodos };

    case 'EDIT_TODO':
      newTodos = state.todos.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );
      saveTodos(newTodos);
      return { ...state, todos: newTodos };

    case 'SET_FILTER':
      return { ...state, filter: action.payload };

    case 'SET_SEARCH':
      return { ...state, searchText: action.payload };

    default:
      return state;
  }
};

export { todoReducer, initialState };
