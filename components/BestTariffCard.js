"use client";

export default function BestTariffCard({ tariff, isSelected, isExpired, onSelect }) {
  const discount = Math.round(((tariff.full_price - tariff.price) / tariff.full_price) * 100);

  return (
    <div
      onClick={() => onSelect(tariff.uiId)}
      className={`relative w-full rounded-[24px] md:rounded-[30px] p-5  md:p-8 cursor-pointer transition-all border-2 flex flex-row items-center justify-between min-h-[110px] md:min-h-[160px]
        ${isSelected
          ? "bg-[#2D3232] border-[#FDB056] shadow-[0_0_20px_rgba(253,176,86,0.15)]"
          : "bg-[#2D3232] border-transparent hover:border-gray-700"}`}
    >
      {!isExpired && (
        <div className="absolute top-0 right-22 lg:right-auto bg-[#FD5656] text-white px-2 py-1 rounded-b-[6px] text-[12px] md:text-[14px] font-bold z-10">
          -{discount}%
        </div>
      )}

      <div className="absolute top-4 right-4 flex items-center gap-2">
        <span className="text-[#FDB056] text-[12px] font-bold uppercase tracking-wider">хит!</span>
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? "border-[#FDB056] bg-[#FDB056]" : "border-gray-600 bg-transparent"}`}>
          {isSelected && (
            <div className="w-2.5 h-2.5 bg-[#2D3232] rounded-full border border-white/20" />
          )}
        </div>
      </div>

      <div className="flex flex-row items-center justify-evenly w-full mt-2">
        <div className="flex flex-col">
          <h3 className="text-[18px] md:text-[24px] font-bold text-white leading-tight">
            {tariff.period}
          </h3>
          <div className="flex flex-col mt-1">
            {!isExpired ? (
              <>
                <span className="text-[30px] max-[320px]:text-[30px] md:text-[50px] font-black text-[#FDB056] leading-none">
                  {tariff.price} ₽
                </span>
                <div className="w-[120px] md:w-auto md:text-right text-center">
                  <span className="text-[#919191] line-through text-[14px] md:text-[20px] font-medium ml-[30px]">
                    {tariff.full_price} ₽
                  </span>
                </div>
              </>
            ) : (
              <span className="text-[23px] md:text-[50px] font-black text-[#FDB056] leading-none">
                {tariff.full_price} ₽
              </span>
            )}
          </div>
        </div>

        <div className="p-2 flex">
          <p className="hidden lg:block ml-auto text-[14px] md:text-[16px] text-gray-300 max-w-[320px] leading-tight font-medium">
            {tariff.text}
          </p>
          <p className="block lg:hidden ml-auto max-w-[120px] text-[14px]">
            Всегда быть в форме
          </p>
        </div>
      </div>
    </div>
  );
}
