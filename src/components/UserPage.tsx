import { useEffect, useRef, type MouseEvent } from "react";
import Elias from "./EliasAuthorHero";
import type { EliasBook, EliasLetter } from "./EliasAuthorHero";
import portraitSrc from "../assets/user-portrait.webp";
import "./UserPage.css";

export type Session = {
  email: string;
  role: "user" | "admin";
};

// Placeholder content for the signed-in space. Individual details arrive later;
// for now every account lands on the same editorial profile.
const BOOKS: EliasBook[] = [
  {
    label: "The latest book",
    title: "A More Intentional Build",
    coverLines: ["A more", "inten-", "tional", "build"],
    topics: ["Craft", "Focus", "Life"],
    art: "sunrise",
    colors: { cover: "#f8dccb", type: "#171412", spine: "#ff9f80" },
    chapter: "Chapter one",
    chapterTitle: "The quiet hours",
    text: "The quiet hours are where we decide what we become. Not in the meetings we fill, but in the unclaimed minutes between them, when no one is asking anything of us at all.",
  },
  {
    label: "Also by Alex",
    title: "Deep Work, Light Life",
    coverLines: ["Deep", "work,", "light", "life"],
    topics: ["Work", "Focus", "Craft"],
    art: "lamp",
    colors: { cover: "#d3e3d2", type: "#171412", spine: "#8fb59a" },
    chapter: "Chapter one",
    chapterTitle: "Busy is not useful",
    text: "Most of what fills a working day is motion, not progress. The work that matters rarely shouts; it waits for a quiet hour and a single, unbroken thought.",
  },
  {
    label: "Also by Alex",
    title: "Notes on Being Here",
    coverLines: ["Notes", "on being", "here"],
    topics: ["Attention", "Presence", "Habit"],
    art: "path",
    colors: { cover: "#e2daf0", type: "#171412", spine: "#b4a6d8" },
    chapter: "Chapter one",
    chapterTitle: "The long walk home",
    text: "Attention is the rarest form of generosity. To give it, we have to put something down first: the phone, the plan, the small need to be somewhere else.",
  },
  {
    label: "Also by Alex",
    title: "Small Days, Long Life",
    coverLines: ["Small", "days,", "long", "life"],
    topics: ["Time", "Habit", "Meaning"],
    art: "days",
    colors: { cover: "#d3e6f1", type: "#171412", spine: "#a3c8de" },
    chapter: "Chapter one",
    chapterTitle: "One honest page",
    text: "A life is made of ordinary days. Change what one of them holds, one honest page, one slow meal, one call returned, and the years begin to follow.",
  },
];

const LETTER: EliasLetter = {
  eyebrow: "A letter to tomorrow",
  greeting: "Dear tomorrow,",
  stamp: "Seal & send",
  postmark: "Tomorrow",
  seal: "A",
  sealing: "Sealed for tomorrow",
  messages: [
    "I will put my phone in the drawer and finish one thing I care about.",
    "I will take the long walk home and listen more than I speak.",
    "I will write one honest page before I open my inbox.",
    "I will say no to one meeting and yes to one quiet hour.",
  ],
  counter: "Letter",
};

/**
 * The signed-in space every account lands on. It reuses the editorial author
 * hero as the shell; the profile details are placeholders until each user's own
 * content is wired in.
 */
export default function UserPage({
  session,
  onSignOut,
}: {
  session: Session;
  onSignOut: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  // Give the decorative nav links real targets inside the hero.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const targets: Array<[string, string]> = [
      ["about", ".ea-intro"],
      ["books", ".ea-book"],
      ["journal", ".ea-pad"],
    ];
    const touched: Array<[HTMLElement, string]> = [];

    for (const [id, selector] of targets) {
      const element = root.querySelector<HTMLElement>(selector);
      if (element && !element.id) {
        element.id = id;
        touched.push([element, id]);
      }
    }

    window.scrollTo(0, 0);

    return () => {
      for (const [element, id] of touched) {
        if (element.id === id) element.removeAttribute("id");
      }
    };
  }, []);

  useEffect(() => {
    const previous = document.title;
    document.title = "DEVCATALYST — Your space";
    return () => {
      document.title = previous;
    };
  }, []);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest('a[href="#logout"]')) {
      event.preventDefault();
      onSignOut();
    }
  };

  return (
    <div className="user-page" ref={rootRef} onClick={handleClick}>
      <Elias
        brand={{ name: "DEVCATALYST", href: "#top" }}
        navLinks={{
          left: [
            { label: "Home", href: "#top", active: true },
            { label: "About", href: "#about" },
          ],
          right: [
            { label: "Books", href: "#books" },
            { label: "Journal", href: "#journal" },
          ],
        }}
        navCta={{ label: "Log out", href: "#logout" }}
        navStatus={{
          label: "Signed in",
          detail: session.role === "admin" ? "Admin access" : "Member access",
        }}
        name={{ first: "Alex", last: "Mercer" }}
        intro={{
          roles: ["Builder", "Writer", "Learner"],
          headline: ["Tools and ideas", "for a more thoughtful", "tomorrow."],
          description:
            "This is your DEVCATALYST space: a placeholder profile for now, ready to become a home for your work, notes, and the things you make.",
        }}
        portrait={{
          src: portraitSrc,
          width: 1072,
          height: 1336,
          alt: "Portrait of the signed-in DEVCATALYST member",
        }}
        books={BOOKS}
        bookCard={{
          href: "#books",
          open: "Open",
          close: "Close and show the next book",
          folio: "1",
        }}
        letter={LETTER}
        socialLinks={[
          { label: "GitHub", href: "https://github.com" },
          { label: "LinkedIn", href: "https://www.linkedin.com" },
          { label: "X", href: "https://x.com" },
        ]}
      />
    </div>
  );
}
