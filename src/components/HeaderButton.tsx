interface HeaderButtonProps {
  text: string;
  href: string;
  active?: boolean;
}

const HeaderButton = ({ text, href, active = false }: HeaderButtonProps) => {
  const className = [
    "header-button",
    active ? "header-button--active" : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      className={className}
      href={href}
      aria-current={active ? "location" : undefined}
    >
      {text}
    </a>
  );
};

export default HeaderButton;
