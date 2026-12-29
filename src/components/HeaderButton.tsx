import Link from "../router/Link";

interface HeaderButtonProps {
  text: string;
  to: string;
  active?: boolean;
}

const HeaderButton = ({ text, to, active = false }: HeaderButtonProps) => {
  const className = [
    "header-button",
    active ? "header-button--active" : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link
      className={className}
      to={to}
      aria-current={active ? "page" : undefined}
    >
      {text}
    </Link>
  );
};

export default HeaderButton;
