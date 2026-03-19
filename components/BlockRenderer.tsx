import type { NoteBlock, RichTextSegment } from "@/lib/api";

function renderRichText(segments?: RichTextSegment[]) {
  if (!segments || segments.length === 0) return null;

  return segments.map((seg, i) => {
    let el: React.ReactNode = seg.text;

    if (seg.code) el = <code key={i} className="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-mono text-pink-600">{el}</code>;
    if (seg.bold) el = <strong key={i}>{el}</strong>;
    if (seg.italic) el = <em key={i}>{el}</em>;
    if (seg.strikethrough) el = <s key={i}>{el}</s>;
    if (seg.underline) el = <u key={i}>{el}</u>;
    if (seg.link) el = <a key={i} href={seg.link} className="text-indigo-600 underline hover:text-indigo-800" target="_blank" rel="noopener noreferrer">{el}</a>;

    return <span key={i}>{el}</span>;
  });
}

function BlockItem({ block }: { block: NoteBlock }) {
  const { type, content, children } = block;
  const richText = renderRichText(content.richText);
  const nested = children && children.length > 0 ? <BlockList blocks={children} /> : null;

  switch (type) {
    case "paragraph":
      return <p className="mb-3 leading-relaxed">{richText}{nested}</p>;

    case "heading_1":
      return <h1 className="text-2xl font-bold mt-8 mb-4">{richText}</h1>;
    case "heading_2":
      return <h2 className="text-xl font-semibold mt-6 mb-3">{richText}</h2>;
    case "heading_3":
      return <h3 className="text-lg font-medium mt-4 mb-2">{richText}</h3>;

    case "bullet_list":
      return (
        <li className="ml-5 list-disc mb-1">
          {richText}
          {nested && <ul className="mt-1">{nested}</ul>}
        </li>
      );

    case "numbered_list":
      return (
        <li className="ml-5 list-decimal mb-1">
          {richText}
          {nested && <ol className="mt-1">{nested}</ol>}
        </li>
      );

    case "to_do":
      return (
        <div className="flex items-start gap-2 mb-2">
          <input
            type="checkbox"
            checked={content.checked ?? false}
            readOnly
            className="mt-1 accent-indigo-600"
          />
          <span className={content.checked ? "line-through text-gray-400" : ""}>
            {richText}
          </span>
        </div>
      );

    case "toggle":
      return (
        <details className="mb-3 border border-gray-200 rounded-lg p-3">
          <summary className="cursor-pointer font-medium">{richText}</summary>
          <div className="mt-2 pl-2">{nested}</div>
        </details>
      );

    case "code":
      return (
        <div className="mb-4">
          {content.language && (
            <span className="text-xs text-gray-400 font-mono">{content.language}</span>
          )}
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono">
            <code>{content.code || (content.richText?.map(s => s.text).join(""))}</code>
          </pre>
        </div>
      );

    case "quote":
      return (
        <blockquote className="border-l-4 border-indigo-300 pl-4 italic text-gray-600 mb-4">
          {richText}
          {nested}
        </blockquote>
      );

    case "callout":
      return (
        <div
          className="flex gap-3 p-4 rounded-lg mb-4"
          style={{ backgroundColor: content.backgroundColor || "#f3f4f6" }}
        >
          {content.icon && <span className="text-xl">{content.icon}</span>}
          <div>{richText}{nested}</div>
        </div>
      );

    case "divider":
      return <hr className="my-6 border-gray-200" />;

    case "image":
      return (
        <figure className="mb-4">
          {content.url && (
            <img
              src={content.url}
              alt={content.caption || ""}
              className="rounded-lg max-w-full h-auto"
              width={content.width}
              height={content.height}
            />
          )}
          {content.caption && (
            <figcaption className="text-sm text-gray-500 mt-2 text-center">
              {content.caption}
            </figcaption>
          )}
        </figure>
      );

    case "video":
      return (
        <div className="mb-4">
          {content.url && (
            <video
              src={content.url}
              controls
              className="rounded-lg max-w-full"
            />
          )}
          {content.caption && (
            <p className="text-sm text-gray-500 mt-2 text-center">{content.caption}</p>
          )}
        </div>
      );

    case "embed":
      return (
        <div className="mb-4 aspect-video">
          {content.embedUrl && (
            <iframe
              src={content.embedUrl}
              className="w-full h-full rounded-lg border-0"
              allowFullScreen
            />
          )}
        </div>
      );

    case "bookmark":
      return (
        <a
          href={content.bookmarkUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="block border border-gray-200 rounded-lg p-4 mb-4 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-start gap-3">
            {content.bookmarkFavicon && (
              <img src={content.bookmarkFavicon} alt="" className="w-5 h-5 mt-0.5" />
            )}
            <div>
              <p className="font-medium text-gray-900">{content.bookmarkTitle || content.bookmarkUrl}</p>
              {content.bookmarkDescription && (
                <p className="text-sm text-gray-500 mt-1">{content.bookmarkDescription}</p>
              )}
            </div>
          </div>
        </a>
      );

    case "table":
      return (
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border border-gray-200 rounded-lg">
            {content.headers && (
              <thead className="bg-gray-50">
                <tr>
                  {content.headers.map((h, i) => (
                    <th key={i} className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-b">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            {content.rows && (
              <tbody>
                {content.rows.map((row, ri) => (
                  <tr key={ri} className="border-b last:border-0">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-4 py-2 text-sm text-gray-600">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>
      );

    default:
      if (richText) return <div className="mb-3">{richText}{nested}</div>;
      return null;
  }
}

function groupListItems(blocks: NoteBlock[]): React.ReactNode[] {
  const result: React.ReactNode[] = [];
  let bulletGroup: NoteBlock[] = [];
  let numberedGroup: NoteBlock[] = [];

  const flushBullet = () => {
    if (bulletGroup.length > 0) {
      result.push(
        <ul key={`ul-${bulletGroup[0].id}`} className="mb-4">
          {bulletGroup.map((b) => <BlockItem key={b.id} block={b} />)}
        </ul>
      );
      bulletGroup = [];
    }
  };

  const flushNumbered = () => {
    if (numberedGroup.length > 0) {
      result.push(
        <ol key={`ol-${numberedGroup[0].id}`} className="mb-4">
          {numberedGroup.map((b) => <BlockItem key={b.id} block={b} />)}
        </ol>
      );
      numberedGroup = [];
    }
  };

  for (const block of blocks) {
    if (block.type === "bullet_list") {
      flushNumbered();
      bulletGroup.push(block);
    } else if (block.type === "numbered_list") {
      flushBullet();
      numberedGroup.push(block);
    } else {
      flushBullet();
      flushNumbered();
      result.push(<BlockItem key={block.id} block={block} />);
    }
  }

  flushBullet();
  flushNumbered();

  return result;
}

export function BlockList({ blocks }: { blocks: NoteBlock[] }) {
  return <>{groupListItems(blocks)}</>;
}

export default function BlockRenderer({ blocks }: { blocks: NoteBlock[] }) {
  return (
    <div className="prose prose-gray max-w-none">
      <BlockList blocks={blocks} />
    </div>
  );
}
