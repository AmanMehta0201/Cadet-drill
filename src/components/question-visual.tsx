type Props = {
  image?: string;
  paperHref?: string;
  questionNumber: number;
};

export function QuestionVisual({ image, paperHref, questionNumber }: Props) {
  if (image) {
    return (
      <a href={image} target="_blank" rel="noreferrer" className="mt-5 block w-fit max-w-full" aria-label={`Open figure for question ${questionNumber}`}>
        <img src={image} alt={`Figure for question ${questionNumber}`} className="max-h-[620px] max-w-full rounded-lg border border-cadet-line object-contain object-left" />
        <span className="mt-1 block text-xs text-cadet-muted">Open figure larger ↗</span>
      </a>
    );
  }

  if (!paperHref) return null;
  return (
    <details className="mt-5 rounded-xl border border-cadet-line bg-slate-50 p-3">
      <summary className="cursor-pointer text-sm font-semibold text-cadet-blue">Show figure from the original paper</summary>
      <iframe title={`Original paper page for question ${questionNumber}`} src={paperHref} className="mt-3 h-[min(65vh,620px)] w-full rounded-lg border border-cadet-line bg-white" />
      <a href={paperHref} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs font-medium text-cadet-blue hover:underline">Open paper page in a new tab ↗</a>
    </details>
  );
}
