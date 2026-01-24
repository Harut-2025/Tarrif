"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [timeLeft, setTimeLeft] = useState(120);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isWarning = timeLeft <= 30;

  const formatNumber = (num) => num.toString().padStart(2, "0");

  const timerColorClass = isWarning ? "text-timer-red" : "text-timer-yellow";
  const fillColorClass = isWarning ? "fill-timer-red" : "fill-timer-yellow";

  return (
    <header className="sticky top-0 z-50 flex items-center justify-center min-h-[103px] py-2 rounded-t-[60px] bg-header-green">
      <div className="flex flex-col items-center gap-2">
        <p className="text-white text-center font-montserrat font-semibold text-2xl leading-[130%] tracking-normal">
          Успейте открыть пробную неделю
        </p>

        <div className="flex items-center justify-center w-[157px] h-[52px]">
          <svg
            width="24"
            height="24"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`mr-2 self-center ${isWarning ? "animate-pulse" : ""}`}
          >
            <path
              d="M4.99781 0.463683C5.22659 -0.154582 6.10105 -0.15458 6.32983 0.463685L7.44113 3.46694C7.51306 3.66132 7.66632 3.81458 7.8607 3.8865L10.864 4.99781C11.4822 5.22659 11.4822 6.10105 10.864 6.32983L7.8607 7.44113C7.66632 7.51306 7.51306 7.66632 7.44113 7.8607L6.32983 10.864C6.10105 11.4822 5.22659 11.4822 4.99781 10.864L3.8865 7.8607C3.81458 7.66632 3.66132 7.51306 3.46694 7.44113L0.463683 6.32983C-0.154582 6.10105 -0.15458 5.22659 0.463685 4.99781L3.46694 3.8865C3.66132 3.81458 3.81458 3.66632 3.8865 3.46694L4.99781 0.463683Z"
              className={fillColorClass}
            />
          </svg>

          <div className={`flex items-center ${isWarning ? "animate-pulse" : ""}`}>
            <span className={`font-raleway font-bold text-[40px] leading-none ${timerColorClass}`}>
              {formatNumber(minutes)}
            </span>
            <span className={`mx-1.5 font-raleway font-bold text-[40px] leading-none ${timerColorClass}`}>
              :
            </span>
            <span className={`font-raleway font-bold text-[40px] leading-none ${timerColorClass}`}>
              {formatNumber(seconds)}
            </span>
          </div>

          <svg
            width="24"
            height="24"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`ml-2 self-center ${isWarning ? "animate-pulse" : ""}`}
          >
            <path
              d="M4.99781 0.463683C5.22659 -0.154582 6.10105 -0.15458 6.32983 0.463685L7.44113 3.46694C7.51306 3.66132 7.66632 3.81458 7.8607 3.8865L10.864 4.99781C11.4822 5.22659 11.4822 6.10105 10.864 6.32983L7.8607 7.44113C7.66632 7.51306 7.51306 7.66632 7.44113 7.8607L6.32983 10.864C6.10105 11.4822 5.22659 11.4822 4.99781 10.864L3.8865 7.8607C3.81458 7.66632 3.66132 7.51306 3.46694 7.44113L0.463683 6.32983C-0.154582 6.10105 -0.15458 5.22659 0.463685 4.99781L3.46694 3.8865C3.66132 3.81458 3.81458 3.66632 3.8865 3.46694L4.99781 0.463683Z"
              className={fillColorClass}
            />
          </svg>
        </div>
      </div>
    </header>
  );
}
