import { useState } from 'react';
import { Todo } from '@/lib/todoStorage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash2, Edit2, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { validateTodoTitle } from '@/lib/sanitization';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEdit = async () => {
    const validation = validateTodoTitle(editTitle);
    if (validation.valid && editTitle !== todo.title) {
      setIsSubmitting(true);
      try {
        await onEdit(todo.id, validation.sanitized);
        setIsEditing(false);
      } catch (error) {
        console.error('Failed to edit todo:', error);
        setEditTitle(todo.title); // Reset on error
        setIsEditing(false);
      } finally {
        setIsSubmitting(false);
      }
    } else if (!validation.valid) {
      // Reset to original title if validation fails
      setEditTitle(todo.title);
      setIsEditing(false);
    } else {
      // No change, just exit edit mode
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleEdit();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={cn(
      "group flex items-center gap-3 p-4 rounded-lg border bg-card transition-all hover:shadow-md",
      todo.completed ? "opacity-75" : ""
    )}>
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        className="flex-shrink-0"
        disabled={isSubmitting}
      />
      
      {isEditing ? (
        <div className="flex-1 flex items-center gap-2">
          <Input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1"
            maxLength={200}
            autoFocus
            disabled={isSubmitting}
          />
          <Button
            size="icon"
            variant="ghost"
            onClick={handleEdit}
            className="h-8 w-8"
            disabled={isSubmitting}
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleCancel}
            className="h-8 w-8"
            disabled={isSubmitting}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <>
          <span className={cn(
            "flex-1 text-foreground break-words",
            todo.completed ? "line-through text-muted-foreground" : ""
          )}>
            {/* React automatically escapes this content, preventing XSS */}
            {todo.title}
          </span>
          
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsEditing(true)}
              className="h-8 w-8"
              disabled={isSubmitting}
            >
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onDelete(todo.id)}
              className="h-8 w-8 text-destructive hover:text-destructive"
              disabled={isSubmitting}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}