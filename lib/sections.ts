export type SectionTab = {
  id: string;
  label: string;
  index: string;
  accent: string;
};

/** The six file sections, shared by the 3D folder, the hero index, and the terminal. */
export const sectionTabs: SectionTab[] = [
  { id: "about", label: "About", index: "01", accent: "#b23a2e" },
  { id: "work", label: "Work", index: "02", accent: "#8a5a2b" },
  { id: "writing", label: "Writing", index: "03", accent: "#3f5d4a" },
  { id: "resume", label: "Resume", index: "04", accent: "#43556b" },
  { id: "gallery", label: "Gallery", index: "05", accent: "#7a4a63" },
  { id: "contact", label: "Contact", index: "06", accent: "#b23a2e" },
];
