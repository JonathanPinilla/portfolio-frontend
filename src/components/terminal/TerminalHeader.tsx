interface TerminalHeaderProps {
  title: string;
}

const TerminalHeader = ({ title }: TerminalHeaderProps) => {
  return (
    <div className="terminal__header">
      <span className="terminal__title">{title}</span>
    </div>
  );
};

export default TerminalHeader;
