"use client";

import { useState, useEffect } from "react";
import { useTimer } from "@/context/TimerContext";
import TariffCard from "./TariffCard";
import BestTariffCard from "./BestTariffCard";
import InfoBlock from "./InfoBlock";
import Checkbox from "./Checkbox";
import GuaranteeSection from "./GuaranteeSection";

export default function TariffSection() {
  const { isExpired } = useTimer();
  const [tariffs, setTariffs] = useState([]);
  const [selectedTariff, setSelectedTariff] = useState(null);
  const [isChecked, setIsChecked] = useState(false);
  const [checkboxError, setCheckboxError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://t-core.fit-hub.pro/Test/GetTariffs")
      .then((res) => res.json())
      .then((data) => {
        setTariffs(data);
        const bestTariff = data.find((t) => t.is_best);
        if (bestTariff) {
          setSelectedTariff(bestTariff.id);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching tariffs:", err);
        setLoading(false);
      });
  }, []);

  const handleBuyClick = () => {
    if (!isChecked) {
      setCheckboxError(true);
      return;
    }
    setCheckboxError(false);
    alert("Покупка оформлена!");
  };

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
    if (checkboxError) setCheckboxError(false);
  };

  if (loading) {
    return (
      <main className="min-h-screen flex flex-col items-center bg-dark-bg pt-12">
        <p className="text-white text-xl">Загрузка...</p>
      </main>
    );
  }

  const bestTariff = tariffs.find((t) => t.is_best);
  const regularTariffs = tariffs.filter((t) => !t.is_best);

  return (
    <main className="min-h-screen flex flex-col items-center bg-dark-bg px-4 pb-12">
      <h1 className="w-full max-w-[1216px] mt-[50px] text-center font-montserrat font-semibold text-2xl md:text-[32px] leading-[130%] text-white">
        Выбери подходящий для себя{" "}
        <span className="text-tariff-orange">тариф</span>
      </h1>

      <div className="w-full max-w-[1216px] mt-8 flex flex-col lg:flex-row gap-8">
        {/* Left - Image Placeholder */}
        <div className="hidden lg:flex lg:w-[400px] items-end justify-center">
          <div className="relative w-full h-[500px] bg-gradient-to-t from-dark-bg to-transparent rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-gray-600">
              <svg className="w-32 h-32 opacity-30" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Right - Tariffs */}
        <div className="flex-1 flex flex-col gap-4">
          {bestTariff && (
            <BestTariffCard
              tariff={bestTariff}
              isSelected={selectedTariff === bestTariff.id}
              isExpired={isExpired}
              onSelect={setSelectedTariff}
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {regularTariffs.map((tariff) => (
              <TariffCard
                key={tariff.id}
                tariff={tariff}
                isSelected={selectedTariff === tariff.id}
                isExpired={isExpired}
                onSelect={setSelectedTariff}
              />
            ))}
          </div>

          <InfoBlock text="Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц." />

          <div className="mt-4">
            <Checkbox
              isChecked={isChecked}
              hasError={checkboxError}
              onChange={handleCheckboxChange}
            />
          </div>

          <button
            onClick={handleBuyClick}
            className="mt-4 w-full max-w-[300px] mx-auto py-3 rounded-full bg-tariff-orange text-white font-montserrat font-semibold text-lg transition-all hover:brightness-110 active:scale-[0.98] animate-button-pulse"
          >
            Купить
          </button>

          <p className="text-gray-500 text-[10px] text-center mt-3 max-w-[500px] mx-auto">
            Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных средств для получения помесячного доступа к приложению.
          </p>
        </div>
      </div>

      <GuaranteeSection />
    </main>
  );
}
