"use client";

export default function TariffCard({ tariff, isSelected, isExpired, onSelect }) {
  const calculateDiscount = (price, fullPrice) => {
    return Math.round(((fullPrice - price) / fullPrice) * 100);
  };

  const discount = calculateDiscount(tariff.price, tariff.full_price);

  return (
    <div
      onClick={() => onSelect(tariff.id)}
      className={`relative cursor-pointer rounded-[34px] p-[30px_20px_26px_19px] transition-all duration-300 [@media(min-width:375px)_and_(max-width:1024px)]:w-full [@media(min-width:375px)_and_(max-width:1024px)]:flex [@media(min-width:375px)_and_(max-width:1024px)]:items-center [@media(min-width:375px)_and_(max-width:1024px)]:gap-4 ${isSelected
          ? "bg-[#313637] border-2 border-[#FDB056]"
          : "bg-[#313637] border-2 border-transparent hover:border-[#FDB056]/50"
        }`}
    >
      {/* Discount Badge */}
      <div
        className={`absolute -top-0 left-9 px-3 py-1 rounded-b-[8px] text-xs font-bold transition-all w-[60px]   duration-500 bg-red-500 text-white ${isExpired ? "opacity-0 scale-0" : "opacity-100 scale-100"
          }`}
      >
        -{discount}%
      </div>

      {/* Period and Price Container */}
      <div className="[@media(min-width:375px)_and_(max-width:1024px)]:flex-shrink-0">
        <h3 className="font-montserrat font-bold text-lg text-white mb-2 text-center [@media(min-width:375px)_and_(max-width:1024px)]:text-left [@media(min-width:375px)_and_(max-width:1024px)]:mb-0">
          {tariff.period}
        </h3>

        {/* Prices */}
        <div className="text-center mb-3 [@media(min-width:375px)_and_(max-width:1024px)]:text-left [@media(min-width:375px)_and_(max-width:1024px)]:mb-0">
          {!isExpired ? (
            <>
              <p className="font-bold text-2xl md:text-3xl text-[#fffff]">
                {tariff.price} ₽
              </p>
              <p className="text-gray-500 line-through text-sm">
                {tariff.full_price} ₽
              </p>
            </>
          ) : (
            <p className="font-bold text-2xl md:text-3xl text-white">
              {tariff.full_price} ₽
            </p>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-400 text-xs text-center [@media(min-width:375px)_and_(max-width:1024px)]:text-left [@media(min-width:375px)_and_(max-width:1024px)]:flex-1">{tariff.text}</p>

      {/* Selected Indicator */}
      <div
        className={`absolute top-4 right-4 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected
            ? "border-tariff-orange bg-tariff-orange"
            : "border-gray-500 bg-transparent"
          }`}
      >
        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
      </div>
    </div>
  );
}
