import { memo, useMemo } from "react";

type Props = {
  text: string;
  className?: string;
};

function buildText(text: string): string {
  return text.replace(/\\n/g, "\n").replace(/\$/g, "").replace(/\\times\b/g, "×").replace(/\\cdot\b/g, "·").replace(/\\div\b/g, "÷").replace(/\\leq\b/g, "≤").replace(/\\geq\b/g, "≥").replace(/\\neq\b/g, "≠").replace(/\\triangle\s*/g, "△").replace(/\\sqrt\{([^{}]+)\}/g, "√($1)").replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)").replace(/[{}]/g, "");
}

export const MathText = memo(function MathText({ text, className }: Props) {
  const plain = useMemo(() => buildText(text), [text]);
  return <span className={className}>{plain}</span>;
});
