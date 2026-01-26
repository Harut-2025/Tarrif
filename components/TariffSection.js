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
// ... (ваши импорты и fetch остаются прежними)

return (
    <main className="w-full bg-[#1A1F20] text-white pb-20 font-montserrat">
      <div className="container mx-auto px-4 max-w-[1100px]">
        
        {/* Header - Центрируем на мобилках для соответствия макету */}
        <header className="py-6 md:pt-16 md:pb-10 text-center lg:text-left">
          <h1 className="font-bold text-[24px] md:text-[40px] leading-[110%] uppercase">
            Выбери подходящий для себя <span className="text-[#FDB056]">тариф</span>
          </h1>
        </header>

        {/* Главный Layout: Колонкой на мобилках, Рядом на десктопе */}
        <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
          
          {/* Фото: Теперь оно ПЕРВОЕ в мобильной очереди (flex-col) */}
          {/* Мы убрали hidden lg:block, чтобы оно не пропадало */}
          <div className="w-full max-w-[300px] md:max-w-[380px] lg:w-1/3">
            <div className="relative aspect-[3/4] lg:sticky lg:top-10">
              <Image
                src="/images/person.png"
                alt="Fitness person"
                fill
                className="object-contain object-bottom"
                priority
              />
            </div>
          </div>

          {/* Правая часть: Тарифы и оформление */}
          <div className="flex-1 w-full">
            <div className="flex flex-col gap-4">
              
              {/* Best Tariff (Хит) */}
              {bestTariff && (
                <BestTariffCard
                  tariff={bestTariff}
                  isSelected={selectedTariff === bestTariff.id}
                  isExpired={isExpired}
                  onSelect={setSelectedTariff}
                />
              )}

              {/* Сетка тарифов: 1 колонка на мобилках, 3 на десктопе  */}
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
            </div>

            {/* Блок под тарифами */}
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
                  Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных средств...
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