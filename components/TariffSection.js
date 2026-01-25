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
    <main >
      <div className="w-[70%] p-4 mx-auto max-w-[1300px] [@media(min-width:375px)_and_(max-width:1024px)]:w-[95%]">
        <div className="flex justify-start m-0 mb-[100px] [@media(min-width:375px)_and_(max-width:1024px)]:justify-center [@media(min-width:375px)_and_(max-width:1024px)]:mb-[40px] [@media(min-width:1024px)_and_(max-width:1440px)]:justify-center">
          <h1 className="text-[40px] font-bold [@media(min-width:375px)_and_(max-width:1024px)]:text-[24px] [@media(min-width:375px)_and_(max-width:1024px)]:text-center">
            Выбери подходящий для себя{" "}
            <span className="text-tariff-orange">тариф</span>
          </h1>
        </div>
        <div className="flex justify-between flex-wrap [@media(min-width:375px)_and_(max-width:1024px)]:flex-col [@media(min-width:375px)_and_(max-width:1024px)]:items-center [@media(min-width:1024px)_and_(max-width:1440px)]:justify-center [@media(min-width:1024px)_and_(max-width:1440px)]:gap-8">
          {/* Left - Person Image */}
          <div className="flex w-[280px] h-[350px] items-end justify-center [@media(min-width:375px)_and_(max-width:1024px)]:w-[250px] [@media(min-width:375px)_and_(max-width:1024px)]:h-[300px] [@media(min-width:375px)_and_(max-width:1024px)]:mb-4 lg:w-[400px] lg:h-auto">
            <div className="relative w-full h-[500px]">
              <Image
                src="/images/person.png"
                alt="Fitness person"
                fill
                className="object-contain object-bottom"
                priority
              />
            </div>
          </div>

          {/* Right - Tariffs */}
          <div className="[@media(min-width:375px)_and_(max-width:1024px)]:flex [@media(min-width:375px)_and_(max-width:1024px)]:flex-col [@media(min-width:375px)_and_(max-width:1024px)]:items-center [@media(min-width:375px)_and_(max-width:1024px)]:w-full [@media(min-width:1024px)_and_(max-width:1440px)]:flex [@media(min-width:1024px)_and_(max-width:1440px)]:flex-col [@media(min-width:1024px)_and_(max-width:1440px)]:items-center">
            <div className="mb-[14px] [@media(min-width:375px)_and_(max-width:1024px)]:w-full">
              {bestTariff && (
                <BestTariffCard
                  tariff={bestTariff}
                  isSelected={selectedTariff === bestTariff.id}
                  isExpired={isExpired}
                  onSelect={setSelectedTariff}
                />
              )}
            </div>
            <div className="grid grid-cols-1 gap-4 [@media(min-width:375px)_and_(max-width:1024px)]:w-full [@media(min-width:375px)_and_(max-width:1024px)]:grid-cols-1 [@media(min-width:1024px)]:grid-cols-3">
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

            <div className="mt-4 [@media(min-width:375px)_and_(max-width:1024px)]:w-full">
              <Checkbox
                isChecked={isChecked}
                hasError={checkboxError}
                onChange={handleCheckboxChange}
              />
            </div>

            <button
              onClick={handleBuyClick}
              className="mt-4 w-full max-w-[300px] mx-auto py-3 rounded-full bg-tariff-orange text-white font-montserrat font-semibold text-lg transition-all hover:brightness-110 active:scale-[0.98] animate-button-pulse [@media(min-width:375px)_and_(max-width:1024px)]:max-w-full"
            >
              Купить
            </button>

            <p className="text-gray-500 text-[10px]  mt-3 max-w-[750px] [@media(min-width:375px)_and_(max-width:1024px)]:max-w-full">
              Нажимая кнопку «Купить», Пользователь соглашается на разовое списание денежных средств для получения пожизненного доступа к приложению. Пользователь соглашается, что данные кредитной/дебетовой карты будут сохранены для осуществления покупок дополнительных услуг сервиса в случае желания пользователя.
            </p>
          </div>
        </div>

        <GuaranteeSection />
      </div>
    </main>
  );
}
