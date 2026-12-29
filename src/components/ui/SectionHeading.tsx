import type { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  id?: string;
  as?: "h2" | "h3";
  align?: "left" | "center";
  size?: "lg" | "md";
  className?: string;
}

const SectionHeading = ({
  children,
  id,
  as: Heading = "h2",
  align = "left",
  size = "lg",
  className,
}: SectionHeadingProps) => {
  const classes = [
    "section-heading",
    `section-heading--${align}`,
    `section-heading--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Heading id={id} className={classes}>
      {children}
    </Heading>
  );
};

export default SectionHeading;
