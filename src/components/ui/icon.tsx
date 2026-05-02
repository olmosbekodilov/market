import type { SVGProps } from "react";

type IconName =
  | "add"
  | "arrow_right_alt"
  | "call"
  | "check_circle"
  | "error"
  | "forum"
  | "inventory_2"
  | "link"
  | "local_shipping"
  | "manage_search"
  | "payments"
  | "schedule"
  | "shield_lock"
  | "task_alt";

type IconProps = {
  name: IconName;
  className?: string;
};

function BaseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      {...props}
    />
  );
}

export function Icon({ name, className = "h-5 w-5" }: IconProps) {
  switch (name) {
    case "arrow_right_alt":
      return (
        <BaseIcon className={className}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </BaseIcon>
      );
    case "link":
      return (
        <BaseIcon className={className}>
          <path d="M10 13a5 5 0 0 1 0-7l1.5-1.5a5 5 0 0 1 7 7L17 13" />
          <path d="M14 11a5 5 0 0 1 0 7L12.5 19.5a5 5 0 0 1-7-7L7 11" />
        </BaseIcon>
      );
    case "task_alt":
    case "check_circle":
      return (
        <BaseIcon className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8.5 12 2.2 2.2 4.8-4.8" />
        </BaseIcon>
      );
    case "shield_lock":
      return (
        <BaseIcon className={className}>
          <path d="M12 3 5 6v5c0 4.5 2.8 8.5 7 10 4.2-1.5 7-5.5 7-10V6l-7-3Z" />
          <rect x="9.25" y="11" width="5.5" height="4.5" rx="1" />
          <path d="M10.5 11V9.8a1.5 1.5 0 1 1 3 0V11" />
        </BaseIcon>
      );
    case "local_shipping":
      return (
        <BaseIcon className={className}>
          <path d="M3 7h10v8H3z" />
          <path d="M13 10h4l3 3v2h-7z" />
          <circle cx="7" cy="17" r="1.5" />
          <circle cx="17" cy="17" r="1.5" />
        </BaseIcon>
      );
    case "forum":
      return (
        <BaseIcon className={className}>
          <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h7A2.5 2.5 0 0 1 16 6.5v4A2.5 2.5 0 0 1 13.5 13H9l-3.5 3V13H6.5A2.5 2.5 0 0 1 4 10.5z" />
          <path d="M14 8.5A2.5 2.5 0 0 1 16.5 6H18a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5v2.5L14 14.5" />
        </BaseIcon>
      );
    case "call":
      return (
        <BaseIcon className={className}>
          <path d="M6.5 4.5h3l1.2 3.2-1.8 1.8a14 14 0 0 0 5.6 5.6l1.8-1.8 3.2 1.2v3a1.5 1.5 0 0 1-1.6 1.5A15.5 15.5 0 0 1 5 6.1 1.5 1.5 0 0 1 6.5 4.5Z" />
        </BaseIcon>
      );
    case "error":
      return (
        <BaseIcon className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5" />
          <path d="M12 16h.01" />
        </BaseIcon>
      );
    case "inventory_2":
      return (
        <BaseIcon className={className}>
          <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" />
          <path d="M4 7.5 12 12l8-4.5" />
          <path d="M12 12v9" />
        </BaseIcon>
      );
    case "payments":
      return (
        <BaseIcon className={className}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 9h18" />
          <path d="M7 14h3" />
          <path d="M15 13.5c0-.8.7-1.5 1.5-1.5h.5c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5h-1c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5h.5c.8 0 1.5-.7 1.5-1.5" />
        </BaseIcon>
      );
    case "manage_search":
      return (
        <BaseIcon className={className}>
          <circle cx="10.5" cy="10.5" r="5.5" />
          <path d="m15 15 4.5 4.5" />
          <path d="M8.5 10.5h4" />
          <path d="M10.5 8.5v4" />
        </BaseIcon>
      );
    case "schedule":
      return (
        <BaseIcon className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </BaseIcon>
      );
    case "add":
      return (
        <BaseIcon className={className}>
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </BaseIcon>
      );
  }
}
