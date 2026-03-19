const API_URL = process.env.ZODBACK_API_URL || "https://api.zoddev.site";
const API_TOKEN = process.env.ZODBACK_API_TOKEN || "";
const PROJECT_SLUG = process.env.NOTES_PROJECT_SLUG || "notes-marc";

async function fetchShowcase<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(
    `${API_URL}/api/notes/v2/showcase/${PROJECT_SLUG}/${path}`,
    {
      ...options,
      headers: {
        "x-api-key": API_TOKEN,
        "Content-Type": "application/json",
        ...options?.headers,
      },
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function getPublishedPages() {
  return fetchShowcase<{
    success: boolean;
    data: NotePage[];
    metadata: ProjectMetadata;
  }>("pages");
}

export async function getPageById(pageId: string) {
  return fetchShowcase<{
    success: boolean;
    data: { page: NotePage; blocks: NoteBlock[] };
    metadata: ProjectMetadata;
  }>(`pages/${pageId}`);
}

// Types

export interface RichTextSegment {
  text: string;
  bold?: boolean;
  italic?: boolean;
  strikethrough?: boolean;
  underline?: boolean;
  code?: boolean;
  link?: string;
  color?: string;
}

export interface BlockContent {
  richText?: RichTextSegment[];
  checked?: boolean;
  language?: string;
  code?: string;
  icon?: string;
  backgroundColor?: string;
  url?: string;
  caption?: string;
  width?: number;
  height?: number;
  embedUrl?: string;
  embedType?: string;
  bookmarkUrl?: string;
  bookmarkTitle?: string;
  bookmarkDescription?: string;
  bookmarkFavicon?: string;
  headers?: string[];
  rows?: string[][];
}

export interface NoteBlock {
  id: string;
  parentBlockId: string | null;
  type: string;
  content: BlockContent;
  position: number;
  children?: NoteBlock[];
}

export interface NotePage {
  id: string;
  title: string;
  icon: string | null;
  coverUrl: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

export interface ProjectMetadata {
  slug: string;
  projectName: string;
}
