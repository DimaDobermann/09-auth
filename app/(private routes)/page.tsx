import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "NoteHub | Your Personal Notes",
  description:
    "NoteHub is your personal space to create, manage, and organize your notes.",
  openGraph: {
    title: "NoteHub | Your Personal Notes",
    description:
      "NoteHub is your personal space to create, manage, and organize your notes.",
    url: "https://notehub.com/",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub",
      },
    ],
  },
};

export default function Home() {
  return (
    <section className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Welcome to NoteHub</h1>
        <p className={styles.description}>
          NoteHub is your personal space to create, manage, and organize your
          notes.
        </p>
      </div>
    </section>
  );
}
