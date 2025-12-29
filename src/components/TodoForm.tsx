import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';
import { validateTodoTitle } from '@/lib/sanitization';

interface TodoFormProps {
  onSubmit: (title: string) => void;
}

export function TodoForm({ onSubmit }: TodoFormProps) {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || isSubmitting) return;
    
    const validation = validateTodoTitle(title);
    if (validation.valid) {
      setIsSubmitting(true);
      try {
        await onSubmit(validation.sanitized);
        setTitle('');
      } catch (error) {
        console.error('Failed to add todo:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a new todo..."
        className="flex-1"
        maxLength={200}
        disabled={isSubmitting}
      />
      <Button type="submit" disabled={!title.trim() || isSubmitting}>
        <Plus className="h-4 w-4 mr-2" />
        Add
      </Button>
    </form>
  );
}