import { Fragment } from "react";

interface HighlightedTextProps {
  /** Text where `**term**` marks a term to render in the accent color. */
  text: string;
}

/** Renders a localized string, turning `**term**` into accent-colored spans. */
const HighlightedText = ({ text }: HighlightedTextProps) => {
  const segments = text.split("**");

  return segments.map((segment, index) =>
    index % 2 === 1 ? (
      <span key={index} className="text-accent">
        {segment}
      </span>
    ) : (
      <Fragment key={index}>{segment}</Fragment>
    ),
  );
};

export default HighlightedText;
