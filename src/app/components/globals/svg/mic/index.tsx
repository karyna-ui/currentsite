import "./style.scss";

export function Mic() {
  return (
    <svg
      className="svg-mic"
      width="128"
      height="128"
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="1"
        y="1"
        width="126"
        height="126"
        rx="63"
        fill="url(#paint0_radial_11255_8642)"
      />
      <rect
        className="svg-mic--gradient"
        x="1"
        y="1"
        width="126"
        height="126"
        rx="63"
        stroke="url(#paint1_linear_11255_8642)"
        strokeWidth="2"
      />
      <path
        d="M78 60V64C78 67.713 76.525 71.274 73.8995 73.8995C71.274 76.525 67.713 78 64 78M64 78C60.287 78 56.726 76.525 54.1005 73.8995C51.475 71.274 50 67.713 50 64V60M64 78V84M64 44C62.4087 44 60.8826 44.6321 59.7574 45.7574C58.6321 46.8826 58 48.4087 58 50V64C58 65.5913 58.6321 67.1174 59.7574 68.2426C60.8826 69.3679 62.4087 70 64 70C65.5913 70 67.1174 69.3679 68.2426 68.2426C69.3679 67.1174 70 65.5913 70 64V50C70 48.4087 69.3679 46.8826 68.2426 45.7574C67.1174 44.6321 65.5913 44 64 44Z"
        stroke="#1A1A1A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <radialGradient
          id="paint0_radial_11255_8642"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(64 64) rotate(90) scale(75)"
        >
          <stop stopColor="white" stopOpacity="0.75" />
          <stop offset="1" stopColor="white" />
        </radialGradient>
        <linearGradient
          id="paint1_linear_11255_8642"
          x1="128"
          y1="128"
          x2="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#35DE9C" />
          <stop offset="0.2" stopColor="#5527DE" />
          <stop offset="0.4" stopColor="#ED3234" />
          <stop offset="0.6" stopColor="#E7B044" />
          <stop offset="0.82" stopColor="#FFF727" />
          <stop offset="1" stopColor="white" />
        </linearGradient>
      </defs>
    </svg>
  );
}
