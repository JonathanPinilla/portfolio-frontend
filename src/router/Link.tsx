import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useRouter } from "./RouterContext";

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

/**
 * Anchor that navigates between the portfolio pages without a full reload,
 * while keeping the real `href` so links can still be opened in a new tab.
 */
const Link = ({ to, onClick, target, ...props }: LinkProps) => {
  const { navigate } = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      (target && target !== "_self")
    ) {
      return;
    }

    event.preventDefault();
    navigate(to);
  };

  return <a href={to} target={target} onClick={handleClick} {...props} />;
};

export default Link;
