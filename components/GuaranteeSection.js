export default function GuaranteeSection() {
  return (
    <div className="w-full mt-12 border border-[#484D4E] rounded-[20px] p-3 [@media(min-width:375px)_and_(max-width:1024px)]:flex [@media(min-width:375px)_and_(max-width:1024px)]:flex-col [@media(min-width:375px)_and_(max-width:1024px)]:items-center [@media(min-width:375px)_and_(max-width:1024px)]:text-center [@media(min-width:1024px)_and_(max-width:1440px)]:flex [@media(min-width:1024px)_and_(max-width:1440px)]:flex-col [@media(min-width:1024px)_and_(max-width:1440px)]:items-center [@media(min-width:1024px)_and_(max-width:1440px)]:text-center">
      <button className="max-w-[460px] bg-[#2D3233] text-[#81FE95] border border-[#81FE95] text-[28px] font-medium rounded-[30px] px-6 py-3 [@media(min-width:375px)_and_(max-width:1024px)]:text-[18px] [@media(min-width:375px)_and_(max-width:1024px)]:w-full">
        гарантия возврата 30 дней
      </button>
      <p className="text-24px leading-130% text-customGray mt-4 [@media(min-width:375px)_and_(max-width:1024px)]:text-[14px]">
        Мы уверены, что наш план сработает для тебя и ты увидишь видимые
        результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
        деньги в течение 30 дней с момента покупки, если ты не получишь видимых
        результатов.
      </p>
    </div>
  );
}
