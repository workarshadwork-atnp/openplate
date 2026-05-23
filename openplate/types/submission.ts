export interface Submission {
  id: string;
  userId: string;
  challengeBriefId: string;
  title: string;
  concept: string;
  ingredients: string;
  substitutions: string | null;
  intended: string;
  changed: string | null;
  platingDescription: string;
  images: SubmissionMedia[];
  aiScore: number | null;
  communityScore: number | null;
  createdAt: string;
}

export interface SubmissionMedia {
  id: string;
  submissionId: string;
  url: string;
  type: "final" | "prep" | "process";
}
