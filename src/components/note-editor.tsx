'use client';

import { useState, useEffect, useTransition, useRef } from 'react';
import type { Note } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  BookText,
  Loader2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { expandNoteWithAI } from '@/ai/flows/expand-note-with-ai';
import { summarizeNote } from '@/ai/flows/summarize-note-with-ai';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useIsMobile } from '@/hooks/use-mobile';

interface NoteEditorProps {
  note: Note;
  onUpdate: (id: string, title: string, content: string) => void;
  onDelete: (id: string) => void;
  onBack?: () => void;
}

export function NoteEditor({ note, onUpdate, onDelete, onBack }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [isSaving, setIsSaving] = useState(false);
  const [isSummarizing, startSummarizing] = useTransition();
  const [isExpanding, startExpanding] = useTransition();

  const isMobile = useIsMobile();
  const { toast } = useToast();

  const isInitialMount = useRef(true);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
    isInitialMount.current = true; // Reset for new note selection
  }, [note.id]);

  useEffect(() => {
    if (isInitialMount.current) {
        isInitialMount.current = false;
        return;
    }
    
    if (title === note.title && content === note.content) {
      return;
    }
    
    setIsSaving(true);
    const handler = setTimeout(() => {
      onUpdate(note.id, title, content);
      setIsSaving(false);
    }, 1000);

    return () => clearTimeout(handler);
  }, [title, content, note.id, note.title, note.content, onUpdate]);

  const handleExpand = () => {
    startExpanding(async () => {
      try {
        const result = await expandNoteWithAI({ noteContent: content });
        setContent(result.expandedContent);
      } catch (error) {
        toast({
          title: 'AI Error',
          description: 'Could not expand the note. Please try again.',
          variant: 'destructive',
        });
      }
    });
  };

  const handleSummarize = () => {
    startSummarizing(async () => {
      try {
        const result = await summarizeNote({ noteContent: content });
        setContent(result.summary);
      } catch (error) {
        toast({
          title: 'AI Error',
          description: 'Could not summarize the note. Please try again.',
          variant: 'destructive',
        });
      }
    });
  };

  const isAiLoading = isExpanding || isSummarizing;

  return (
    <div className="flex h-full flex-col bg-background">
      <header className="flex items-center justify-between border-b p-4 h-[65px] flex-shrink-0">
        <div className="flex items-center gap-2">
         {isMobile && onBack && (
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          <div className="text-sm text-muted-foreground">
            {isSaving ? (
                <span className='flex items-center gap-2'><Loader2 className="h-4 w-4 animate-spin" /> Saving...</span>
            ) : 'Saved'}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleSummarize} disabled={isAiLoading || !content}>
            {isSummarizing ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <BookText className="mr-2 h-4 w-4" />
            )}
            Summarize
          </Button>
          <Button variant="outline" size="sm" onClick={handleExpand} disabled={isAiLoading || !content}>
            {isExpanding ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Expand
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="icon" aria-label="Delete note">
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete this note.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => onDelete(note.id)}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </header>
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl py-8 px-4 md:px-8">
            <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Untitled Note"
            className="border-none bg-transparent p-0 text-3xl md:text-4xl font-bold tracking-tight shadow-none focus-visible:ring-0 mb-6 font-headline"
            />
            <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing your thoughts..."
            className="h-full min-h-[calc(100vh-250px)] resize-none border-none bg-transparent p-0 shadow-none focus-visible:ring-0 text-base md:text-lg leading-relaxed"
            />
        </div>
      </div>
    </div>
  );
}
