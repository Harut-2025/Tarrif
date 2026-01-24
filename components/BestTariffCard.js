"use client";

export default function BestTariffCard({ tariff, isSelected, isExpired, onSelect }) {
  const calculateDiscount = (price, fullPrice) => {
    return Math.round(((fullPrice - price) / fullPrice) * 100);
  };

  const discount = calculateDiscount(tariff.price, tariff.full_price);

  return (
    <div
      onClick={() => onSelect(tariff.id)}
      className={`relative cursor-pointer rounded-[34px] p-[30px_20px_26px_19px] md:p-[30px_80px_26px_19px] transition-all duration-300 ${
        isSelected
          ? "bg-[#313637] border-2 border-[#FDB056]"
          : "bg-[#313637] border-2 border-transparent hover:border-[#FDB056]/50"
      }`}
    >
      {/* Discount Badge */}
      <div
        className={`absolute -top-3 left-4 px-3 py-1 rounded-full text-xs font-bold transition-all duration-500 bg-header-green text-white ${
          isExpired ? "opacity-0 scale-0" : "opacity-100 scale-100"
        }`}
      >
        -{discount}%
      </div>

      {/* Hit Badge */}
      <div className="absolute top-4 right-4 px-3 py-1 rounded text-xs font-bold bg-tariff-orange text-white">
        хит!
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h3 className="font-montserrat font-bold text-xl md:text-2xl text-white mb-2">
            {tariff.period}
          </h3>
          <div className="flex items-baseline gap-3">
            {!isExpired ? (
              <>
                <span className="font-bold text-3xl md:text-4xl text-tariff-orange">
                  {tariff.price} ₽
                </span>
                <span className="text-gray-500 line-through text-lg">
                  {tariff.full_price} ₽
                </span>
              </>
            ) : (
              <span className="font-bold text-3xl md:text-4xl text-white">
                {tariff.full_price} ₽
              </span>
            )}
          </div>
        </div>
        <p className="text-gray-400 text-sm max-w-[200px]">{tariff.text}</p>
      </div>

      {/* Selected Indicator */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 left-4 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          isSelected
            ? "border-tariff-orange bg-tariff-orange"
            : "border-gray-500 bg-transparent"
        }`}
      >
        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
      </div>
    </div>
  );
}
