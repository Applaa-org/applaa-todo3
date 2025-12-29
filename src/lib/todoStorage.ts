import { encryptData, decryptData } from './encryption';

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
    return Array.isArray(decrypted) ? decrypted : [];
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

export const createTodo = (title: string): Todo => {
  const newTodo: Todo = {
    id: Date.now().toString(),
    title: title.trim(),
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