type Props = { text: string; className?: string };

/** Renders explicit underline markers from question bank text without injecting HTML. */
export function QuestionText({ text, className }: Props) {
  const parts = text.split(/(<u>.*?<\/u>)/g);
  return (
    <span className={className}>
      {parts.map((part, index) => {
        const match = part.match(/^<u>(.*?)<\/u>$/s);
        return match ? <u key={index} className="decoration-2 underline-offset-4">{match[1]}</u> : part;
      })}
    </span>
  );
}
