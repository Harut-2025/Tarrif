export default function InfoBlock({ text }) {
  return (
    <div className="flex items-center gap-3 bg-[#313637] rounded-[20px] p-4 mt-2 max-w-[500px] [@media(min-width:375px)_and_(max-width:1024px)]:max-w-full [@media(min-width:375px)_and_(max-width:1024px)]:w-full h-[76px] md:h-[78px]">
      <div><p className="text-[#FDB056] text-[20px]">!</p></div>
      <p className="text-gray-300 text-[10px] md:text-[14px] leading-[130%]  text-[#FFFFFF]" >{text}</p>
    </div>
  );
}
