"use client";

export default function BestTariffCard({ tariff, isSelected, isExpired, onSelect }) {
  const calculateDiscount = (price, fullPrice) => {
    return Math.round(((fullPrice - price) / fullPrice) * 100);
  };

  const discount = calculateDiscount(tariff.price, tariff.full_price);

  return (
    <div
      onClick={() => onSelect(tariff.id)}
      className={`relative cursor-pointer rounded-[30px] transition-all duration-300 mx-auto
        /* Mobile & Tablet Bridge (375px to 768px) */
        w-full max-w-[343px] min-[480px]:max-w-none min-h-[130px] py-5 pr-4 pl-5 min-[480px]:pl-[30px] flex flex-row items-center justify-between
        /* Desktop (768px+) */
        md:max-w-full md:h-auto md:p-10 md:flex-row
        ${isSelected
          ? "bg-[#313637] border-2 border-[#FDB056] shadow-lg shadow-[#FDB056]/10"
          : "bg-[#313637] border-2 border-transparent hover:border-[#FDB056]/50"
      }`}
    >
      {/* Discount Badge */}
      {!isExpired && (
        <div className="absolute top-0 right-[50px] min-[480px]:right-[62px] md:right-auto md:-top-0.5 md:left-6 px-2 py-0.5 font-medium text-[13px] min-[480px]:text-[16px] md:text-[22px] leading-[130%] bg-red-500 text-white w-fit rounded-b-[6px] md:rounded-b-[8px] z-10">
          -{discount}%
        </div>
      )}

      {/* Badges and Selector */}
      <div className="absolute top-[6px] right-[14px] md:top-3 md:right-4 flex gap-2 items-center">
        <div className="font-montserrat font-medium text-[13px] min-[480px]:text-[16px] md:text-xs leading-[130%] tracking-[0.03em] text-[#FDB056] uppercase">
          хит!
        </div>
        <div
          className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 flex items-center justify-center transition-all ${
            isSelected
              ? "border-[#FDB056] bg-[#FDB056]"
              : "border-gray-500 bg-transparent"
          }`}
        >
          {isSelected && <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white" />}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-row items-center justify-between w-full md:gap-8 mt-2 md:mt-0">
        
        {/* Left Side: Period & Price */}
        <div className="flex flex-col justify-center flex-shrink-0">
          <h3 className="font-montserrat font-medium text-[16px] min-[480px]:text-[18px] md:text-2xl leading-[120%] text-white">
            {tariff.period}
          </h3>
          
          <div className="flex flex-col items-start leading-tight">
            {!isExpired ? (
              <>
                <span className="font-montserrat font-semibold text-[30px] min-[480px]:text-[34px] md:text-4xl leading-[100%] text-[#FDB056]">
                  {tariff.price} ₽
                </span>
                <span className="font-montserrat font-normal text-[14px] min-[480px]:text-[16px] md:text-lg leading-[120%] text-gray-500 line-through">
                  {tariff.full_price} ₽
                </span>
              </>
            ) : (
              <span className="font-montserrat font-semibold text-[30px] min-[480px]:text-[34px] md:text-4xl leading-[100%] text-white">
                {tariff.full_price} ₽
              </span>
            )}
          </div>
        </div>

        {/* Right Side: Description Text */}
        <p className="font-montserrat font-normal text-[14px] md:text-base leading-[130%] text-gray-400 max-w-[150px] sm:max-w-[180px] md:max-w-[400px] text-left md:text-left pr-2 md:pr-0">
          <span className="md:hidden">Всегда быть в форме</span>
          <span className="hidden md:inline">{tariff.text}</span>
        </p>
      </div>
    </div>
  );
}