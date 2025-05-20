"use client";

import { useOutsideClickEvent } from "@studio-freight/hamo";
import cn from "clsx";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import "./style.scss";

type DropdownProps = {
  placeholder: string;
  options: string[];
  selected: string;
  readonly?: boolean;
  onSelect: Dispatch<SetStateAction<string>>;
};

export default function Dropdown({
  placeholder,
  options,
  selected,
  readonly,
  onSelect,
}: DropdownProps) {
  const [open, setOpen] = useState(false);

  const el = useRef(null);
  useOutsideClickEvent(el, () => {
    setOpen(false);
  });

  return (
    <div
      className={cn("dropdown", open && "open", readonly && "readonly")}
      ref={el}
      style={
        {
          "--dropdown-height": `${
            40 + options.length * 23 + options.length * 6
          }px`,
        } as React.CSSProperties
      }
    >
      <button
        className={cn("toggle", "label-s")}
        onClick={() => {
          setOpen(!open);
        }}
      >
        <span>{selected || placeholder}</span>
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
      </button>

      <div className="options" data-lenis-prevent>
        {options.map((option, i) => (
          <button
            className={cn("option", "label-s")}
            key={i}
            onClick={() => {
              onSelect(option);
              setOpen(false);
            }}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
