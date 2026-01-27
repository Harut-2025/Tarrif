"use client";

import { useState, useEffect } from "react";
import { useTimer } from "@/context/TimerContext";
import Image from "next/image";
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

        const normalizedTariffs = data.map((t, index) => ({
          ...t,
          uiId: `${t.id}-${t.is_best ? "best" : "regular"}-${index}`,
        }));

        setTariffs(normalizedTariffs);

        const bestTariff = normalizedTariffs.find((t) => t.is_best);
        if (bestTariff) {
          setSelectedTariff(bestTariff.uiId);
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

    const selected = tariffs.find((t) => t.uiId === selectedTariff);
    alert(`Покупка оформлена! Тариф id: ${selected?.id}`);
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-dark-bg">
        <p className="text-white text-xl">Загрузка...</p>
      </main>
    );
  }

  const bestTariff = tariffs.find((t) => t.is_best);
  const regularTariffs = tariffs.filter((t) => !t.is_best);

  return (
    <main className="w-full bg-[#1A1F20] text-white pb-20 font-montserrat">
      <div className="container mx-auto px-4 max-w-[1216px]">
        <header className="py-6 md:pt-16 md:pb-10 text-left">
          <h1 className="font-bold text-[22px] min-[375px]:text-[24px] md:text-[40px] leading-[110%] uppercase">
            Выбери подходящий для себя{" "}
            <span className="text-[#FDB056]">тариф</span>
          </h1>
        </header>

        <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
          {/* Левая картинка */}
          <div className="w-full flex justify-center lg:w-1/3">
            <div className="relative w-[99px] h-[200px] min-[375px]:w-[124px] min-[375px]:h-[250px] md:w-[380px] md:h-[767px] lg:sticky lg:top-10">
              <Image
                src="/images/person.png"
                alt="Fitness person"
                fill
                className="object-contain object-bottom"
                priority
              />
            </div>
          </div>

          {/* Тарифы */}
          <div className="flex-1 w-full">
            <div className="flex flex-col gap-4">
              {bestTariff && (
                <BestTariffCard
                  tariff={bestTariff}
                  isSelected={selectedTariff === bestTariff.uiId}
                  isExpired={isExpired}
                  onSelect={(id) => setSelectedTariff(id)}
                />
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {regularTariffs.slice().reverse().map((tariff) => (
                  <TariffCard
                    key={tariff.uiId}
                    tariff={tariff}
                    isSelected={selectedTariff === tariff.uiId}
                    isExpired={isExpired}
                    onSelect={(id) => setSelectedTariff(id)}
                  />
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <InfoBlock text="Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц." />

              <div className="flex flex-col items-center lg:items-start max-w-[500px] mx-auto lg:mx-0">
                <Checkbox
                  isChecked={isChecked}
                  onChange={() => setIsChecked(!isChecked)}
                  hasError={checkboxError}
                />

                <button
                  onClick={handleBuyClick}
                  className="mt-6 w-full py-5 rounded-[60px] bg-[#FDB056] text-[#2D3232] font-black text-xl uppercase tracking-wider hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-orange-500/20"
                >
                  Купить
                </button>

                <p className="mt-4 text-[11px] text-gray-500 leading-tight opacity-70 text-center lg:text-left">
                  Нажимая кнопку «Купить», Пользователь соглашается на разовое
                  списание денежных средств...
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <GuaranteeSection />
        </div>
      </div>
    </main>
  );
}
