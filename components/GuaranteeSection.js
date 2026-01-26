"use client";

export default function GuaranteeSection() {
  return (
    <div className="w-full mt-12 border border-[#484D4E] rounded-[20px] p-6 md:p-8 flex flex-col items-center lg:items-start  lg:text-left bg-[#2D3233]/30">
      {/* Guarantee Badge/Button */}
      <button 
        disabled 
        className="w-full max-w-[460px] bg-[#2D3233] text-[#81FE95] border border-[#81FE95] text-lg sm:text-xl md:text-[28px] font-medium rounded-[30px] px-6 py-3 transition-colors"
      >
        гарантия возврата 30 дней
      </button>

      {/* Description Text */}
      <p className="mt-6 text-sm text-[13px] md:text-[24px] lg:text-[22px] md:text-[28px] leading-relaxed text-gray-400 max-w-[1000px]">
        Мы уверены, что наш план сработает для тебя и ты увидишь видимые
        результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
        деньги в течение 30 дней с момента покупки, если ты не получишь видимых
        результатов.
      </p>
    </div>
  );
}