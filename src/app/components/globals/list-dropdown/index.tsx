"use client";

import { useOutsideClickEvent } from "@studio-freight/hamo";
import clsx from "clsx";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import "./style.scss";

type ListDropdownProps = {
  placeholder: string;
  options: string[];
  selected: string;
  readonly?: boolean;
  onSelect: Dispatch<SetStateAction<string>>;
};
export default function ListDropdown({
  placeholder,
  options,
  selected,
  readonly,
  onSelect,
}: ListDropdownProps) {
  const [open, setOpen] = useState(false);

  const el = useRef(null);
  useOutsideClickEvent(el, () => {
    setOpen(false);
  });

  const optionEls = options
    .filter((option) => option !== selected)
    .map((option) => (
      <p
        className="p-n"
        key={option}
        onClick={() => {
          onSelect(option);
          setOpen(false);
        }}
      >
        {option}
      </p>
    ))

  return (
    <div
      className={clsx("list-dropdown border-gray", readonly && "readonly")}
      ref={el}
      style={
        {
          "--dropdown-height": `${40 + 8 + (options.length - 1) * 24}px`,
        } as React.CSSProperties
      }
    >
      <div
        className={clsx("list-dropdown--label", open && "open")}
        onClick={() => setOpen(!open)}
      >
        <p className="p-n">{selected || placeholder}</p>

        <svg
          width="8"
          height="9"
          viewBox="0 0 8 9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clipPath="url(#clip0_910_750)">
            <path
              d="M6.80469 3.49997L6.33328 3.02856L3.99995 5.3619L1.66662 3.02856L1.19521 3.49997L3.99995 6.30471L6.80469 3.49997Z"
              fill="#5C5C5C"
              stroke="#5C5C5C"
              strokeWidth="0.3"
              strokeLinecap="square"
            />
          </g>
          <defs>
            <clipPath id="clip0_910_750">
              <rect
                width="8"
                height="8"
                fill="white"
                transform="translate(8 0.5) rotate(90)"
              />
            </clipPath>
          </defs>
        </svg>
      </div>

      {!readonly && (
        <div className={clsx("list-dropdown--options", open && "open")}>
          {optionEls} 
        </div>
      )}
    </div>
  );
}
