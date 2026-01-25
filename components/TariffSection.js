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
        setTariffs(data);
        const bestTariff = data.find((t) => t.is_best);
        if (bestTariff) setSelectedTariff(bestTariff.id);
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
    <main className="w-full bg-dark-bg text-white pb-20">
      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Header */}
        <header className="py-10 lg:py-16 text-center lg:text-left">
          <h1 className="font-montserrat font-bold text-[22px] min-[480px]:text-[24px] md:text-[40px] leading-[110%] tracking-[0.01em] text-left">
            Выбери подходящий для себя{" "}
            <span className="text-tariff-orange">тариф</span>
          </h1>
        </header>

        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-16">
          
          {/* Left Side: Image - Hidden on small mobile or resized */}
          <div className="relative w-[99.28px] h-[200px] min-[480px]:w-[124.1px] min-[480px]:h-[250px] md:w-full md:max-w-[400px] md:h-auto md:aspect-[3/4] lg:sticky lg:top-10">
            <Image
              src="/images/person.png"
              alt="Fitness person"
              fill
              className="object-contain object-bottom"
              priority
            />
          </div>

          {/* Right Side: Tariffs & Checkout */}
          <div className="flex-1 w-full max-w-[800px]">
            {/* Best Tariff (Featured) */}
            <div className="mb-6 w-full">
              {bestTariff && (
                <BestTariffCard
                  tariff={bestTariff}
                  isSelected={selectedTariff === bestTariff.id}
                  isExpired={isExpired}
                  onSelect={setSelectedTariff}
                />
              )}
            </div>

            {/* Regular Tariffs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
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

            {/* Info and Actions */}
            <div className="space-y-6">
              <InfoBlock text="Следуя плану на 3 месяца и более, люди получают в 2 раза лучший результат, чем за 1 месяц." />
              
              <div className="flex flex-col items-center lg:items-start">
                <Checkbox
                  isChecked={isChecked}
                  hasError={checkboxError}
                  onChange={() => {
                    setIsChecked(!isChecked);
                    if (checkboxError) setCheckboxError(false);
                  }}
                />

                <button
                  onClick={handleBuyClick}
                  className="mt-6 w-full md:w-[300px] py-4 rounded-full bg-tariff-orange text-white font-bold text-lg uppercase tracking-wide transition-all hover:brightness-110 active:scale-95 animate-button-pulse"
                >
                  Купить
                </button>

                <p className="mt-4 text-[10px] text-gray-400 text-center lg:text-left leading-relaxed">
                  Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных средств для получения пожизненного доступа к приложению. Пользователь соглашается, что данные кредитной/дебетовой карты будут сохранены для осуществления покупок дополнительных услуг сервиса в случае желания пользователя.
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