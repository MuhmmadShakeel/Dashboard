import React from "react";

const Button = ({
  text,
  bgHover = "black", // hover background
  textHover = "white", // hover text
  cutHover = "white", // cut shape
  onClick,
}) => {
  // Map props to Tailwind classes
  const bgHoverClass =
    bgHover === "black"
      ? "group-hover:bg-black"
      : bgHover === "white"
      ? "group-hover:bg-white"
      : "";
  const textHoverClass =
    textHover === "white"
      ? "group-hover:text-white"
      : textHover === "black"
      ? "group-hover:text-black"
      : "";
  const cutColorClass =
    cutHover === "white"
      ? "bg-white"
      : cutHover === "black"
      ? "bg-black"
      : "";

  return (
    <div>
      <button
        onClick={onClick}
        className="relative overflow-hidden bg-[#FFEE02] w-[170px] px-6 py-3 cursor-pointer font-semibold text-black transition-all duration-500 group"
        style={{ clipPath: "polygon(100% 0, 85% 100%, 0 100%, 0 0)" }}
      >
        {/* Cut Shape */}
        <div
          className={`absolute top-0 right-2 h-full w-[50px] ${cutColorClass} z-20`}
          style={{ clipPath: "polygon(100% 0, 45% 100%, 25% 100%, 78% 0)" }}
        ></div>

        {/* Hover Background */}
        <span
          className={`absolute inset-0 w-0 transition-all duration-500 group-hover:w-full z-10 ${bgHoverClass}`}
        ></span>

        {/* Text */}
        <span
          className={`relative z-30 ms-[-30px] transition-colors duration-500 ${textHoverClass}`}
        >
          {text}
        </span>
      </button>
    </div>
  );
};

export default Button;
