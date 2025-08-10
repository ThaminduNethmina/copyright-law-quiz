export type Question = {
  id: number;
  text: string;
  correct: "Fair use" | "Not fair use";
  explanation: string;
};

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text:
      "A teacher copies one chapter of a textbook and shares it with students for a class discussion. Fair use or not?",
    correct: "Fair use",
    explanation:
      "Educational use in a classroom can be fair use when only a small portion is copied (not the whole book).",
  },
  {
    id: 2,
    text:
      "A student downloads a full movie from a piracy site to watch at home for free. Fair use or not?",
    correct: "Not fair use",
    explanation:
      "This is piracy, not fair use. Downloading full copyrighted works from illegal sources is infringement.",
  },
  {
    id: 3,
    text:
      "A meme is made using a famous celebrity photo with added text for humor, and posted on social media. Fair use or not?",
    correct: "Fair use",
    explanation:
      "Memes can be fair use under parody or commentary when they transform the image for humor or satire (context matters).",
  },
  {
    id: 4,
    text:
      "A YouTuber uses 15 seconds of a popular song in a video review, without permission. Fair use or not?",
    correct: "Not fair use",
    explanation:
      "Even short music clips can infringe if they use a recognizable portion without commentary or permission (often flagged by Content ID).",
  },
  {
    id: 5,
    text:
      "A non-profit group scans and shares a full copyrighted book online for free. Fair use or not?",
    correct: "Not fair use",
    explanation:
      "Sharing an entire work typically exceeds fair use, even for free or educational purposes.",
  },
  {
    id: 6,
    text:
      "A journalist quotes two paragraphs from a published article in a news report, with credit. Fair use or not?",
    correct: "Fair use",
    explanation:
      "Quoting a small part for reporting, criticism, or commentary — with attribution — is classic fair use.",
  },
  {
    id: 7,
    text:
      "A university journalism student includes short excerpts from multiple newspaper articles in a research paper analyzing how different outlets report the same event. Fair use or not?",
    correct: "Fair use",
    explanation:
      "Small excerpts used for educational, analytical, and transformative purposes (comparison/analysis) favor fair use.",
  },
  {
    id: 8,
    text:
      "An artist remixes parts of a famous song with new beats and lyrics and uploads it for free online. Fair use or not?",
    correct: "Not fair use",
    explanation:
      "Remixing recognizable parts of music usually requires permission, even if non-commercial.",
  },
  {
    id: 9,
    text:
      "A student includes a copyrighted photo in a school project, with the source credited. Fair use or not?",
    correct: "Fair use",
    explanation:
      "Using small portions for personal education (like a school project) generally supports fair use.",
  },
  {
    id: 10,
    text:
      "A company uses a famous cartoon character in its product advertisement. Fair use or not?",
    correct: "Not fair use",
    explanation:
      "Commercial advertising using a well-known character without permission is infringement (and may implicate trademark).",
  },
];

export function feedbackMessage(score: number): string {
  if (score <= 4) return "You’ve got more to learn about fair use!";
  if (score <= 7) return "Good job - you know the basics!";
  return "Excellent! You're a pro!";
}
