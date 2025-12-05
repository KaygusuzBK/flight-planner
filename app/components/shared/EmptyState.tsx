import { Plane } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title?: string;
  description: string;
  className?: string;
}

export function EmptyState({ 
  icon, 
  title, 
  description, 
  className 
}: EmptyStateProps) {
  return (
    <div className={cn("text-center py-8 sm:py-12", className)}>
      {icon || <Plane className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground/50 mx-auto mb-3 sm:mb-4" />}
      {title && <h3 className="text-sm sm:text-base font-medium mb-2">{title}</h3>}
      <p className="text-xs sm:text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

