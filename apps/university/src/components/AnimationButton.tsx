import React from "react";

// One real button. The hover effect is plain CSS, so the page contains a
// single "SIGN UP NOW" button instead of two stacked copies.
export const AnimationButton = ({
  label = "SIGN UP NOW",
  onClick,
}: {
  label?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mx-auto flex h-14 w-40 cursor-pointer items-center justify-center rounded-lg border-4 border-[#b68938] font-bold text-[#b68938] transition-all duration-200 hover:border-transparent hover:bg-custom-gradient hover:text-bgPrimary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b68938]"
    >
      {label}
    </button>
  );
};
