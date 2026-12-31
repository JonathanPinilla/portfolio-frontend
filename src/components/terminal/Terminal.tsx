import type { ReactNode } from "react";
import "./Terminal.css";

interface TerminalProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

const Terminal = ({ title, children, footer, className }: TerminalProps) => {
  const classes = className ? `terminal ${className}` : "terminal";

  return (
    <div className={classes}>
      <div className="terminal__header">
        <span className="terminal__title">{title}</span>
      </div>
      <div className="terminal__body">{children}</div>
      {footer ? <div className="terminal__footer">{footer}</div> : null}
    </div>
  );
};

export default Terminal;
