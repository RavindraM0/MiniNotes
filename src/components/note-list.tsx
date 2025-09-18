'use client';

import { FilePlus, Search } from 'lucide-react';
import type { Note } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface NoteListProps {
  notes: Note[];
  activeNoteId: string | null;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onSelectNote: (id: string) => void;
  onCreateNote: () => void;
}

export function NoteList({
  notes,
  activeNoteId,
  searchTerm,
  onSearchChange,
  onSelectNote,
  onCreateNote,
}: NoteListProps) {
  const filteredNotes = notes
    .filter(
      (note) =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="flex h-full flex-col bg-card overflow-hidden">
      <div className="p-4 border-b">
        <Logo />
      </div>
      <div className="flex items-center gap-2 border-b p-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search notes..."
            className="pl-10 h-9"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <Button
          size="icon"
          variant="default"
          onClick={onCreateNote}
          aria-label="Create new note"
        >
          <FilePlus className="h-4 w-4" />
        </Button>
      </div>
      <ScrollArea className="flex-1">
        {filteredNotes.length > 0 ? (
          <ul className="p-2">
            {filteredNotes.map((note) => (
              <li key={note.id}>
                <button
                  onClick={() => onSelectNote(note.id)}
                  className={cn(
                    'w-full text-left p-3 rounded-lg transition-colors',
                    activeNoteId === note.id
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-secondary'
                  )}
                >
                  <h3 className="font-semibold truncate text-sm">
                    {note.title || 'Untitled Note'}
                  </h3>
                  <div className="flex justify-between items-center">
                    <p
                      className={cn(
                        'text-xs truncate w-2/3',
                        activeNoteId === note.id
                          ? 'text-primary-foreground/80'
                          : 'text-muted-foreground'
                      )}
                    >
                      {note.content.substring(0, 80) || 'No content'}
                    </p>
                    <p
                     className={cn(
                      'text-xs truncate',
                      activeNoteId === note.id
                        ? 'text-primary-foreground/60'
                        : 'text-muted-foreground/80'
                    )}
                    >
                      {formatDistanceToNow(new Date(note.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-8 text-center text-sm text-muted-foreground">
            {searchTerm ? 'No notes found.' : 'Create your first note!'}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
