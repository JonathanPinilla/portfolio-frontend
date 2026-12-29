import type { ReactNode } from "react";

interface TerminalBodyProps {
  children: ReactNode;
}

const TerminalBody = ({ children }: TerminalBodyProps) => {
  return <div className="terminal__body">{children}</div>;
};

export default TerminalBody;
