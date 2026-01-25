"use client";

export default function BestTariffCard({ tariff, isSelected, isExpired, onSelect }) {
  const calculateDiscount = (price, fullPrice) => {
    return Math.round(((fullPrice - price) / fullPrice) * 100);
  };

  const discount = calculateDiscount(tariff.price, tariff.full_price);

  return (
    <div
      onClick={() => onSelect(tariff.id)}
      className={`relative cursor-pointer rounded-[34px] p-[30px_20px_26px_19px] md:p-[30px_80px_26px_19px] transition-all duration-300 [@media(min-width:375px)_and_(max-width:1024px)]:w-full ${isSelected
        ? "bg-[#313637] border-2 border-[#FDB056]"
        : "bg-[#313637] border-2 border-transparent hover:border-[#FDB056]/50"
        }`}
    >
      {/* Discount Badge */}
      <div
        className={`absolute -top-0.5 left-10 px-3   font-bold transition-all duration-500 bg-red-500 text-white text-[22px] w-[66px]  rounded-b-[8px]  ${isExpired ? "opacity-0 scale-0" : "opacity-100 scale-100"
          }`}
      >
        -{discount}%
      </div>

      <div className="absolute  top-4 right-4 flex gap-[10px] items-center   ">
        
        {/* Hit Badge */}
        <div className="font-bold text-xs text-[#FDB056]">
          хит!
        </div>

        {/* Selected Indicator */}
        <div
          className={` w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected
              ? "border-tariff-orange bg-tariff-orange"
              : "border-gray-500 bg-transparent"
            }`} >
       
          {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
        </div>
      </div>
      <div className="flex items-center  justify-center gap-[10px]">
        <div>
          <h3 className="font-montserrat font-bold text-xl md:text-2xl text-white mb-2">
            {tariff.period}
          </h3>
          <div className="flex  items-baseline   flex-col " >
            {!isExpired ? (
              <>
                <span className="font-bold text-3xl md:text-4xl text-tariff-orange">
                  {tariff.price} ₽
                </span>
                <span className="text-gray-500 line-through text-lg pl-[40px]  ">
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
        <p className="text-gray-400 text-sm max-w-[300px] ">{tariff.text}</p>
      </div>


    </div>
  );
}
