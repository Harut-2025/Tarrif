export default function InfoBlock({ text }) {
  return (
    <div className="flex items-stretch gap-3 bg-[#313637] rounded-[20px] p-4 mt-2">
      <div className="w-1 bg-timer-yellow rounded-full flex-shrink-0" />
      <p className="text-gray-300 text-sm">{text}</p>
    </div>
  );
}
