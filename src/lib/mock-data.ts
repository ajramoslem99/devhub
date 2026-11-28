interface ItemType {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface Collection {
  id: string;
  name: string;
  description: string;
  isFavorite: boolean;
}

export interface Item {
  id: string;
  itemTypeId: (typeof itemTypes)[number]["id"];
  collectionIds: readonly (typeof collections)[number]["id"][];
  title: string;
  description: string;
  tags: readonly string[];
  updatedAt: string;
  isPinned: boolean;
  isFavorite: boolean;
}

interface User {
  id: string;
  name: string;
  email: string;
}

export const itemTypes = [
  { id: "snippets", name: "Snippets", icon: "Code", color: "#3b82f6" },
  { id: "prompts", name: "Prompts", icon: "Sparkles", color: "#8b5cf6" },
  { id: "commands", name: "Commands", icon: "Terminal", color: "#f97316" },
  { id: "notes", name: "Notes", icon: "StickyNote", color: "#fde047" },
  { id: "files", name: "Files", icon: "File", color: "#6b7280" },
  { id: "images", name: "Images", icon: "Image", color: "#ec4899" },
  { id: "links", name: "Links", icon: "Link", color: "#10b981" },
] as const satisfies readonly ItemType[];

export const collections = [
  {
    id: "react-patterns",
    name: "React Patterns",
    description: "Common React patterns and hooks",
    isFavorite: true,
  },
  {
    id: "python-snippets",
    name: "Python Snippets",
    description: "Useful Python code snippets",
    isFavorite: false,
  },
  {
    id: "context-files",
    name: "Context Files",
    description: "AI context files for projects",
    isFavorite: true,
  },
  {
    id: "interview-prep",
    name: "Interview Prep",
    description: "Technical interview preparation",
    isFavorite: false,
  },
  {
    id: "git-commands",
    name: "Git Commands",
    description: "Frequently used Git commands",
    isFavorite: true,
  },
  {
    id: "ai-prompts",
    name: "AI Prompts",
    description: "Curated AI prompts for coding",
    isFavorite: false,
  },
] as const satisfies readonly Collection[];

export const items: readonly Item[] = [
  {
    id: "use-auth-hook",
    itemTypeId: "snippets",
    collectionIds: ["react-patterns", "interview-prep"],
    title: "useAuth Hook",
    description: "Custom authentication hook for React applications",
    tags: ["react", "auth", "hooks"],
    updatedAt: "2026-01-15T12:00:00Z",
    isPinned: true,
    isFavorite: true,
  },
  {
    id: "api-error-handling",
    itemTypeId: "snippets",
    collectionIds: ["react-patterns", "ai-prompts"],
    title: "API Error Handling Pattern",
    description: "Fetch wrapper with exponential backoff retry logic",
    tags: ["api", "fetch", "retries"],
    updatedAt: "2026-01-12T12:00:00Z",
    isPinned: true,
    isFavorite: false,
  },
  {
    id: "read-json-file",
    itemTypeId: "snippets",
    collectionIds: ["python-snippets"],
    title: "Read a JSON File",
    description: "Load UTF-8 JSON with pathlib",
    tags: ["python", "json"],
    updatedAt: "2026-01-11T12:00:00Z",
    isPinned: false,
    isFavorite: false,
  },
  {
    id: "format-traceback",
    itemTypeId: "snippets",
    collectionIds: ["python-snippets"],
    title: "Format a Traceback",
    description: "Capture a Python exception traceback as text",
    tags: ["python", "debugging"],
    updatedAt: "2026-01-10T12:00:00Z",
    isPinned: false,
    isFavorite: false,
  },
  {
    id: "code-review-checklist",
    itemTypeId: "notes",
    collectionIds: [
      "react-patterns",
      "context-files",
      "interview-prep",
      "git-commands",
      "ai-prompts",
    ],
    title: "Code Review Checklist",
    description: "Things to check before approving a change",
    tags: ["review", "testing"],
    updatedAt: "2026-01-09T12:00:00Z",
    isPinned: false,
    isFavorite: true,
  },
  {
    id: "python-debugging-notes",
    itemTypeId: "notes",
    collectionIds: ["python-snippets", "interview-prep"],
    title: "Python Debugging Notes",
    description: "Common traceback patterns and how to read them",
    tags: ["python", "debugging"],
    updatedAt: "2026-01-08T12:00:00Z",
    isPinned: false,
    isFavorite: false,
  },
  {
    id: "react-hooks-reference",
    itemTypeId: "links",
    collectionIds: ["react-patterns", "interview-prep"],
    title: "React Hooks Reference",
    description: "Official reference for built-in React hooks",
    tags: ["react", "hooks"],
    updatedAt: "2026-01-07T12:00:00Z",
    isPinned: false,
    isFavorite: false,
  },
  {
    id: "project-overview",
    itemTypeId: "files",
    collectionIds: ["context-files"],
    title: "project-overview.md",
    description: "Product scope and architecture for DevHub",
    tags: ["devhub", "context"],
    updatedAt: "2026-01-06T12:00:00Z",
    isPinned: false,
    isFavorite: false,
  },
  {
    id: "coding-standards",
    itemTypeId: "files",
    collectionIds: ["context-files"],
    title: "coding-standards.md",
    description: "Project conventions for code and styling",
    tags: ["devhub", "context"],
    updatedAt: "2026-01-05T12:00:00Z",
    isPinned: false,
    isFavorite: false,
  },
  {
    id: "api-review-prompt",
    itemTypeId: "prompts",
    collectionIds: ["ai-prompts", "interview-prep"],
    title: "Review an API Design",
    description: "Ask for feedback on endpoints, error handling, and edge cases",
    tags: ["api", "review"],
    updatedAt: "2026-01-04T12:00:00Z",
    isPinned: false,
    isFavorite: true,
  },
  {
    id: "explain-code-prompt",
    itemTypeId: "prompts",
    collectionIds: ["ai-prompts"],
    title: "Explain a Code Snippet",
    description: "Ask for a walkthrough of a snippet and its inputs and outputs",
    tags: ["code", "learning"],
    updatedAt: "2026-01-03T12:00:00Z",
    isPinned: false,
    isFavorite: false,
  },
  {
    id: "git-compact-history",
    itemTypeId: "commands",
    collectionIds: ["git-commands"],
    title: "git log --oneline",
    description: "Show one line per commit",
    tags: ["git", "history"],
    updatedAt: "2026-01-02T12:00:00Z",
    isPinned: false,
    isFavorite: false,
  },
  {
    id: "git-list-stashes",
    itemTypeId: "commands",
    collectionIds: ["git-commands"],
    title: "git stash list",
    description: "List saved sets of working tree changes",
    tags: ["git", "stash"],
    updatedAt: "2026-01-01T12:00:00Z",
    isPinned: false,
    isFavorite: false,
  },
  {
    id: "dashboard-layout",
    itemTypeId: "images",
    collectionIds: [],
    title: "Dashboard Layout",
    description: "Reference screenshot for the DevHub dashboard",
    tags: ["design", "dashboard"],
    updatedAt: "2025-12-31T12:00:00Z",
    isPinned: false,
    isFavorite: false,
  },
];

export const currentUser: User = {
  id: "john-doe",
  name: "John Doe",
  email: "john@example.com",
};
