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
        w-full max-w-[343px] min-h-[130px] p-4 flex flex-row items-center justify-between
        /* Desktop (768px+) */
        md:max-w-full md:h-auto md:p-10 md:flex-row
        ${isSelected
          ? "bg-[#313637] border-2 border-[#FDB056] shadow-lg shadow-[#FDB056]/10"
          : "bg-[#313637] border-2 border-transparent hover:border-[#FDB056]/50"
      }`}
    >
      {/* Discount Badge */}
      {!isExpired && (
        <div className="absolute -top-0.5 left-6 px-2 py-0.5 font-bold bg-red-500 text-white text-sm md:text-[22px] w-fit rounded-b-[6px] md:rounded-b-[8px] z-10">
          -{discount}%
        </div>
      )}

      {/* Badges and Selector */}
      <div className="absolute top-3 right-4 flex gap-2 items-center">
        <div className="font-bold text-[10px] md:text-xs text-[#FDB056] uppercase">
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
          <h3 className="font-montserrat font-bold text-lg md:text-2xl text-white">
            {tariff.period}
          </h3>
          
          <div className="flex flex-col items-start leading-tight">
            {!isExpired ? (
              <>
                <span className="font-bold text-2xl md:text-4xl text-[#FDB056]">
                  {tariff.price} ₽
                </span>
                <span className="text-gray-500 line-through text-xs md:text-lg">
                  {tariff.full_price} ₽
                </span>
              </>
            ) : (
              <span className="font-bold text-2xl md:text-4xl text-white">
                {tariff.full_price} ₽
              </span>
            )}
          </div>
        </div>

        {/* Right Side: Description Text */}
        <p className="text-gray-400 text-[11px] md:text-base max-w-[150px] sm:max-w-[180px] md:max-w-[400px] text-right md:text-left leading-snug pr-2 md:pr-0">
          {tariff.text}
        </p>
      </div>
    </div>
  );
}