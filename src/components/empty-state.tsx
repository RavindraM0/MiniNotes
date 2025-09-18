import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function EmptyState({ onCreateNote }: { onCreateNote: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 text-center p-8">
      <div className="rounded-full bg-secondary p-6">
        <FileText className="h-12 w-12 text-secondary-foreground opacity-75" />
      </div>
      <h2 className="text-2xl font-semibold">No note selected</h2>
      <p className="max-w-xs text-muted-foreground">
        Create a new note or select one from the list to start your next masterpiece.
      </p>
      <Button onClick={onCreateNote}>Create a new note</Button>
    </div>
  );
}
