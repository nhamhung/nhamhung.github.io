import { NUS_TALK_HASH } from "../utils/talkRoute";

type SpeakingEntry = {
  id: string;
  title: string;
  description: string;
  presentationPath?: string;
};

export const speaking: SpeakingEntry[] = [
  {
    id: "singapore-university-fair",
    title: "Twelve years in Singapore",
    description:
      "A university fair talk about my journey from ASEAN scholar to mentor, the Singapore university system, and what studying overseas can open up for students.",
    presentationPath: "speaking/singapore-university-fair/",
  },
  {
    id: "nus-computer-science",
    title: "NUS Computer Science · Mở lối tương lai",
    description:
      "My earlier NUS Computer Science talk, with interactive examples from across the discipline.",
    presentationPath: NUS_TALK_HASH,
  },
];
