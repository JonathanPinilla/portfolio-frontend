import type { ReactNode } from "react";
import TerminalBody from "./TerminalBody";
import TerminalHeader from "./TerminalHeader";
import "./Terminal.css";

interface TerminalProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

const Terminal = ({ title, children, footer, className }: TerminalProps) => {
  const classes = ["terminal", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <TerminalHeader title={title} />
      <TerminalBody>{children}</TerminalBody>
      {footer ? <div className="terminal__footer">{footer}</div> : null}
    </div>
  );
};

export default Terminal;
