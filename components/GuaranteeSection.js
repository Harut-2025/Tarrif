export default function GuaranteeSection() {
  return (
    <div className="w-full max-w-[1216px] mt-12">
      <button className="px-6 py-3 rounded-full border-2 border-tariff-orange text-tariff-orange font-semibold hover:bg-tariff-orange/10 transition-all">
        гарантия возврата 30 дней
      </button>
      <p className="text-gray-400 text-sm mt-4 max-w-[700px]">
        Мы уверены, что наш план сработает для тебя и ты увидишь видимые
        результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
        деньги в течение 30 дней с момента покупки, если ты не получишь видимых
        результатов.
      </p>
    </div>
  );
}
