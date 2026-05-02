import type { PropsWithChildren } from "react";

type ContainerProps = PropsWithChildren<{
  className?: string;
}>;

export function Container({ children, className }: ContainerProps) {
  const classes = ["mx-auto w-full max-w-[96rem] px-5 sm:px-8 lg:px-12", className]
    .filter(Boolean)
    .join(" ");

  return <div className={classes}>{children}</div>;
}
