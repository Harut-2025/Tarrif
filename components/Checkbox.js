"use client";

export default function Checkbox({ isChecked, hasError, onChange }) {
  return (
    <label
      className={`flex items-start gap-3 cursor-pointer group ${
        hasError ? "animate-shake" : ""
      }`}
    >
      <div
        className={`relative w-5 h-5 rounded border-2 flex-shrink-0 transition-all mt-0.5 ${
          hasError
            ? "border-red-500 bg-red-500/20"
            : isChecked
            ? "border-tariff-orange bg-tariff-orange"
            : "border-gray-500 group-hover:border-tariff-orange"
        }`}
      >
        {isChecked && (
          <svg
            className="absolute inset-0 w-full h-full text-white p-0.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      <input
        type="checkbox"
        checked={isChecked}
        onChange={onChange}
        className="sr-only"
      />
      <span
        className={`text-sm transition-colors ${
          hasError ? "text-red-500" : "text-[#CDCDCD]"
        }`}
      >
        Я согласен с{" "}
        <a
          href="#"
          className={`underline ${hasError ? "text-red-500 hover:text-red-500/80" : "text-[#CDCDCD] hover:text-[#CDCDCD]/80"}`}
        >
          офертой рекуррентных платежей
        </a>{" "}
        и{" "}
        <a
          href="#"
          className={`underline ${hasError ? "text-red-500 hover:text-red-500/80" : "text-[#CDCDCD] hover:text-[#CDCDCD]/80"}`}
        >
          Политикой конфиденциальности
        </a>
      </span>
    </label>
  );
}
