import { useTodos } from '@/hooks/useTodos';
import { TodoForm } from '@/components/TodoForm';
import { TodoItem } from '@/components/TodoItem';
import { TodoStats } from '@/components/TodoStats';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

export function TodoList() {
  const {
    todos,
    loading,
    completedCount,
    totalCount,
    addTodo,
    editTodo,
    removeTodo,
    toggleComplete,
  } = useTodos();

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-muted-foreground">Loading todos...</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Todo App</CardTitle>
          <CardDescription>Manage your daily tasks efficiently</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <TodoForm onSubmit={addTodo} />
          
          {todos.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <AlertCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No todos yet. Add one above to get started!</p>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                {todos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleComplete}
                    onEdit={editTodo}
                    onDelete={removeTodo}
                  />
                ))}
              </div>
              
              <TodoStats completed={completedCount} total={totalCount} />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}