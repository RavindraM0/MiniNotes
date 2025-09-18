'use client';

import { useState, useMemo } from 'react';
import type { Note } from '@/lib/types';
import { NoteList } from '@/components/note-list';
import { NoteEditor } from '@/components/note-editor';
import { EmptyState } from '@/components/empty-state';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

// Initial sample data
const initialNotes: Note[] = [
  {
    id: '1',
    title: 'Welcome to Inkling!',
    content:
      'This is a sample note. You can create, edit, and delete notes. Use the AI assistant to summarize or expand your ideas.',
    createdAt: Date.now() - 10000,
  },
  {
    id: '2',
    title: 'Meeting Notes - Q2 Planning',
    content:
      'Discussed project timelines for the upcoming quarter. Key takeaways: Project A deadline is June 1st. Project B will be scoped out by next week. Marketing campaign to launch in mid-May. Need to follow up with the design team on new mockups.',
    createdAt: Date.now() - 20000,
  },
  {
    id: '3',
    title: 'My novel idea',
    content:
      'A story about a time-traveling librarian who must collect overdue books from historical figures.',
    createdAt: Date.now(),
  },
];

export default function Home() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [activeNoteId, setActiveNoteId] = useState<string | null>('3');
  const [searchTerm, setSearchTerm] = useState('');
  const isMobile = useIsMobile();

  const handleCreateNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: 'Untitled Note',
      content: '',
      createdAt: Date.now(),
    };
    setNotes((prevNotes) => [newNote, ...prevNotes]);
    setActiveNoteId(newNote.id);
  };

  const handleSelectNote = (id: string) => {
    setActiveNoteId(id);
  };

  const handleUpdateNote = (id: string, title: string, content: string) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, title, content, createdAt: Date.now() } : note
      )
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    if (activeNoteId === id) {
      const remainingNotes = notes
        .filter((n) => n.id !== id)
        .sort((a, b) => b.createdAt - a.createdAt);
      setActiveNoteId(
        remainingNotes.length > 0 ? remainingNotes[0].id : null
      );
    }
  };

  const activeNote = useMemo(() => {
    return notes.find((note) => note.id === activeNoteId) || null;
  }, [notes, activeNoteId]);

  const showNoteList = !isMobile || (isMobile && !activeNoteId);
  const showNoteEditor = !isMobile || (isMobile && activeNoteId);
  
  if (isMobile && activeNoteId) {
    return (
      <main className="h-screen w-full">
         <NoteEditor
            key={activeNote?.id}
            note={activeNote!}
            onUpdate={handleUpdateNote}
            onDelete={handleDeleteNote}
            onBack={() => setActiveNoteId(null)}
          />
      </main>
    )
  }

  return (
    <main className="flex h-screen w-full">
      <div
        className={cn(
          'border-r transition-all duration-300',
          showNoteList ? 'w-full md:w-[320px] lg:w-[380px]' : 'w-0 p-0 border-none'
        )}
      >
        <NoteList
          notes={notes}
          activeNoteId={activeNoteId}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onSelectNote={handleSelectNote}
          onCreateNote={handleCreateNote}
        />
      </div>

      <div className={cn('flex-1 transition-all duration-300', showNoteEditor ? 'block' : 'hidden')}>
        {activeNote ? (
          <NoteEditor
            key={activeNote.id}
            note={activeNote}
            onUpdate={handleUpdateNote}
            onDelete={handleDeleteNote}
          />
        ) : (
          <EmptyState onCreateNote={handleCreateNote} />
        )}
      </div>
    </main>
  );
}
