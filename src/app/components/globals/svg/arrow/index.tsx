import "./style.scss";

export function Arrow() {
  return (
    <svg
      className="svg-arrow"
      width="6"
      height="14"
      viewBox="0 0 6 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="normal">
        <path
          d="M5.99963 0.701172L2.99998 0.701172L2.99998 4.90076L5.99963 4.90076L5.99963 0.701172Z"
          fill="#EEEEEE"
        />
        <path
          d="M2.99963 4.90137L-1.91792e-05 4.90137L-1.91792e-05 9.10095H2.99963L2.99963 4.90137Z"
          fill="#EEEEEE"
        />
        <path
          d="M5.99963 9.09961H2.99998L2.99998 13.2992H5.99963L5.99963 9.09961Z"
          fill="#EEEEEE"
        />
      </g>
      <g className="hover" transform="translate(6, 0)">
        <path
          d="M5.99963 0.701172L2.99998 0.701172L2.99998 4.90076L5.99963 4.90076L5.99963 0.701172Z"
          fill="#EEEEEE"
        />
        <path
          d="M2.99963 4.90137L-1.91792e-05 4.90137L-1.91792e-05 9.10095H2.99963L2.99963 4.90137Z"
          fill="#EEEEEE"
        />
        <path
          d="M5.99963 9.09961H2.99998L2.99998 13.2992H5.99963L5.99963 9.09961Z"
          fill="#EEEEEE"
        />
      </g>
    </svg>
  );
}
