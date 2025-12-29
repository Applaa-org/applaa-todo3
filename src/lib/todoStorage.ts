import { encryptData, decryptData } from './encryption';
import { validateTodoTitle } from './sanitization';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'todos_encrypted_secure';

export const getTodos = (): Todo[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const decrypted = decryptData(stored);
    if (!Array.isArray(decrypted)) return [];
    
    // Validate and sanitize all loaded todos
    return decrypted.map(todo => {
      if (typeof todo === 'object' && todo !== null) {
        const validation = validateTodoTitle(todo.title || '');
        return {
          ...todo,
          title: validation.sanitized || 'Untitled Todo'
        };
      }
      return null;
    }).filter(Boolean) as Todo[];
  } catch (error) {
    console.error('Error loading todos:', error);
    return [];
  }
};

export const saveTodos = (todos: Todo[]): void => {
  try {
    const encrypted = encryptData(todos);
    localStorage.setItem(STORAGE_KEY, encrypted);
  } catch (error) {
    console.error('Error saving todos:', error);
  }
};

export const createTodo = (title: string): Todo | null => {
  // Validate and sanitize input before creating
  const validation = validateTodoTitle(title);
  
  if (!validation.valid) {
    console.warn('Invalid todo title provided:', title);
    return null;
  }
  
  const newTodo: Todo = {
    id: Date.now().toString(),
    title: validation.sanitized,
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  const todos = getTodos();
  todos.unshift(newTodo);
  saveTodos(todos);
  return newTodo;
};

export const updateTodo = (id: string, updates: Partial<Todo>): Todo | null => {
  // If updating title, validate and sanitize it
  if (updates.title !== undefined) {
    const validation = validateTodoTitle(updates.title);
    if (!validation.valid) {
      console.warn('Invalid todo title provided for update:', updates.title);
      return null;
    }
    updates.title = validation.sanitized;
  }
  
  const todos = getTodos();
  const index = todos.findIndex(todo => todo.id === id);
  
  if (index === -1) return null;
  
  todos[index] = {
    ...todos[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  
  saveTodos(todos);
  return todos[index];
};

export const deleteTodo = (id: string): boolean => {
  const todos = getTodos();
  const filteredTodos = todos.filter(todo => todo.id !== id);
  
  if (filteredTodos.length === todos.length) return false;
  
  saveTodos(filteredTodos);
  return true;
};

export const toggleTodo = (id: string): Todo | null => {
  const todos = getTodos();
  const todo = todos.find(todo => todo.id === id);
  
  if (!todo) return null;
  
  return updateTodo(id, { completed: !todo.completed });
};