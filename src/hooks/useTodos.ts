import { useState, useEffect, useCallback } from 'react';
import { Todo, getTodos, createTodo, updateTodo, deleteTodo, toggleTodo } from '@/lib/todoStorage';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = useCallback(async () => {
    try {
      setLoading(true);
      const storedTodos = await getTodos();
      setTodos(storedTodos);
    } catch (error) {
      console.error('Error loading todos:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTodo = useCallback(async (title: string) => {
    if (!title.trim()) return;
    
    try {
      const newTodo = await createTodo(title);
      if (newTodo) {
        setTodos(prev => [newTodo, ...prev]);
      }
    } catch (error) {
      console.error('Error adding todo:', error);
      throw error;
    }
  }, []);

  const editTodo = useCallback(async (id: string, title: string) => {
    if (!title.trim()) return;
    
    try {
      const updated = await updateTodo(id, { title: title.trim() });
      if (updated) {
        setTodos(prev => prev.map(todo => todo.id === id ? updated : todo));
      }
    } catch (error) {
      console.error('Error editing todo:', error);
      throw error;
    }
  }, []);

  const removeTodo = useCallback(async (id: string) => {
    try {
      const success = await deleteTodo(id);
      if (success) {
        setTodos(prev => prev.filter(todo => todo.id !== id));
      }
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  }, []);

  const toggleComplete = useCallback(async (id: string) => {
    try {
      const updated = await toggleTodo(id);
      if (updated) {
        setTodos(prev => prev.map(todo => todo.id === id ? updated : todo));
      }
    } catch (error) {
      console.error('Error toggling todo:', error);
      throw error;
    }
  }, []);

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return {
    todos,
    loading,
    completedCount,
    totalCount,
    addTodo,
    editTodo,
    removeTodo,
    toggleComplete,
    refresh: loadTodos,
  };
}