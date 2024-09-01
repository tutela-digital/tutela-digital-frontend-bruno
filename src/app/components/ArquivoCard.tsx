import { BiSearch } from "react-icons/bi";

function ArquivoCard() {
  return (
    <div className="flex flex-col gap-2 border border-slate-300 rounded-sm shadow-sm w-60 h-72">
      <div className="bg-slate-100 p-2 border-b border-slate-300">
        <span>ee8a89d8</span>
      </div>
      <div className="px-4 grow">
        <div className="border-b border-slate-300 flex flex-col items-center justify-center h-full gap-2">
          <div className="w-[120px] h-[120px] bg-gray-100 rounded-sm shadow"></div>

          <span>1987 - Marlon</span>
        </div>
      </div>
      <div className="flex items-center justify-center p-2 ">
        <button className="bg-blue-500 text-white p-2 rounded-sm">
          <BiSearch className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default ArquivoCard;
