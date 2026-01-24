export default function InfoBlock({ text }) {
  return (
    <div className="flex items-stretch gap-3 bg-[#313637] rounded-[20px] p-4 mt-2 max-w-[500px]" >
      <div><p className="text-[#FDB056] text-[20px]">!</p></div>
      <p className="text-gray-300 text-sm leading-[130%] text-[#FFFFFF]" >{text}</p>
    </div>
  );
}
