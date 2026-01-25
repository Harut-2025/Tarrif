"use client";

export default function TariffCard({ tariff, isSelected, isExpired, onSelect }) {
  const calculateDiscount = (price, fullPrice) => {
    return Math.round(((fullPrice - price) / fullPrice) * 100);
  };

  const discount = calculateDiscount(tariff.price, tariff.full_price);

  return (
    <div
      onClick={() => onSelect(tariff.id)}
      className={`relative cursor-pointer rounded-[34px] transition-all duration-300 mx-auto
        /* Mobile: Responsive width for <375px, fixed height */
        w-[92%] max-w-[340px] h-[130px] p-4 flex flex-row items-center gap-4
        /* Desktop: Resets at md (768px) */
        md:w-full md:h-auto md:flex-col md:text-center md:p-6 md:gap-2
        ${isSelected
          ? "bg-[#313637] border-2 border-[#FDB056] shadow-md shadow-[#FDB056]/5"
          : "bg-[#313637] border-2 border-transparent hover:border-[#FDB056]/50"
        }`}
    >
      {/* Discount Badge */}
      {!isExpired && (
        <div
          className="absolute -top-0.5 left-6 md:left-1/2 md:-translate-x-1/2 px-2 py-1 rounded-b-[8px] text-[10px] md:text-xs font-bold bg-red-500 text-white w-fit min-w-[45px] flex justify-center items-center z-10"
        >
          -{discount}%
        </div>
      )}

      {/* Radio Indicator */}
      <div
        className={`absolute top-4 right-4 w-4 h-4 md:w-5 md:h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          isSelected
            ? "border-[#FDB056] bg-[#FDB056]"
            : "border-gray-500 bg-transparent"
        }`}
      >
        {isSelected && <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white" />}
      </div>

      {/* Period and Price Container */}
      <div className="flex-shrink-0 flex flex-col justify-center min-w-[90px] md:mt-4">
        <h3 className="font-montserrat font-bold text-sm md:text-lg text-white leading-tight">
          {tariff.period}
        </h3>

        <div className="mt-1">
          {!isExpired ? (
            <>
              <p className="font-bold text-xl md:text-2xl text-white leading-none">
                {tariff.price} ₽
              </p>
              <p className="text-gray-500 line-through text-[10px] md:text-xs mt-0.5">
                {tariff.full_price} ₽
              </p>
            </>
          ) : (
            <p className="font-bold text-xl md:text-2xl text-white leading-none">
              {tariff.full_price} ₽
            </p>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="flex-1 pr-4 md:pr-0">
        <p className="text-gray-400 text-[10px] md:text-xs leading-snug md:mt-2 text-left md:text-center line-clamp-3">
          {tariff.text}
        </p>
      </div>
    </div>
  );
}