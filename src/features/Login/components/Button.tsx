import { IconType } from "react-icons";

import { twMerge } from "tailwind-merge";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  Icon?: IconType;
}

export default function Button({
  title,
  Icon,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={twMerge('text-white bg-primary flex items-center p-3 rounded-full w-96 my-2 px-5 font-semibold disabled:opacity-50 hover:opacity-95', className)}
      {...rest}
    >
      {Icon && <Icon className="mr-3" size={20} />} {title}
    </button >
  )
}
