"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api/clientApi";
import Modal from "@/components/Modal/Modal";

import css from "../../../(private routes)/notes/[id]/NoteDetails.module.css";

export default function NotePreviewClient() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const {
    data: note,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    enabled: Boolean(id),
    refetchOnMount: false,
  });

  return (
    <Modal onClose={() => router.back()}>
      {isLoading && <p>Loading note...</p>}

      {isError && (
        <p>
          Error loading note:{" "}
          {error instanceof Error ? error.message : "Unknown error"}
        </p>
      )}

      {!isLoading && !isError && !note && <p>Note not found.</p>}

      {note && (
        <div className={css.container}>
          <article className={css.item}>
            <header className={css.header}>
              <h2>{note.title}</h2>
              <span className={css.tag}>{note.tag}</span>
            </header>

            <p className={css.content}>{note.content}</p>

            <p className={css.date}>
              Created: {new Date(note.createdAt).toLocaleString()}
            </p>
          </article>
        </div>
      )}
    </Modal>
  );
}
