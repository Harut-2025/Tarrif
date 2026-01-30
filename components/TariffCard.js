"use client";

export default function TariffCard({ tariff, isSelected, isExpired, onSelect }) {
  const discount = Math.round(((tariff.full_price - tariff.price) / tariff.full_price) * 100);

  return (
    <div
      onClick={() => onSelect(tariff.uiId)}
      className={`relative w-full rounded-[24px] md:rounded-[30px] p-5 md:p-6 cursor-pointer transition-all border-2 flex flex-row md:flex-col items-center md:justify-between min-h-[110px] md:min-h-[335px]  gap-4
        ${isSelected ? "bg-[#2D3232] border-[#FDB056]" : "bg-[#2D3232] border-transparent hover:border-gray-700"}`}
    >
      {!isExpired && (
        <div className="absolute top-0 md:left-6 right-15 bg-[#FD5656] md:max-w-[60px] text-white px-2 md:px-3 py-1 rounded-b-lg text-[12px] md:text-sm font-bold z-10">
          -{discount}%
        </div>
      )}

      <div className="absolute top-4 right-4 md:top-6 md:right-6">
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected ? "border-[#FDB056]" : "border-gray-600"}`}>
          {isSelected && <div className="w-2.5 h-2.5 bg-[#FDB056] rounded-full" />}
        </div>
      </div>

      <div className="flex justify-evenly md:flex-col items-center w-full mt-2 md:mt-8">
        <div>
          <h3 className="text-[16px] mb-[16px] md:text-[24px] font-medium text-white leading-tight md:mb-[20px]">
            {tariff.period}
          </h3>

         <div className="flex flex-col md:items-center mt-1 md:mt-4 md:mb-[30px] md:h-[84px]">
             {!isExpired ? (
              <>
                <div className="text-[28px] md:text-[49px] font-black text-white leading-none ">
                  {tariff.price} ₽
                </div>
                <div className="text-[#919191] md:ml-[60px] ml-[30px] line-through text-[16px] md:text-[24px]">
                  {tariff.full_price} ₽
                </div>
              </>
            ) : (
              <div className="text-[28px] md:text-[45px] lg:text-[41px] font-black text-white leading-none">
                {tariff.full_price} ₽
              </div>
            )}
          </div>
        </div>
        <p className="text-[12px] md:text-[14px] mt-2 md:mt-6 leading-tight items-center max-w-[111px] md:max-w-none">
          {tariff.text}
        </p>
      </div>
    </div>
  );
}
