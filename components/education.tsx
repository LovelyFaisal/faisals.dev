export default function Education() {
  return (
    <div className="flex flex-col gap-6 py-10">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold">التعليم</h2>
        <p className="text-[#64748B] text-sm">المسار الأكاديمي</p>
      </div>

      <div className="relative border-r border-white/10 mr-2">
        <div className="relative pr-6">
          <div className="absolute right-[-5.5px] top-1.5 size-2.5 rounded-full bg-primary border-2 border-[rgb(10,10,12)] ring-2 ring-primary/20"></div>
          <h3 className="font-bold text-white text-[18.2px] mb-1">
            بكالوريوس تقنية معلومات
          </h3>
          <p className="text-xs text-slate-400 font-medium mb-1">
            جامعة الأمير مساعد بن عبدالرحمن
          </p>
        </div>
      </div>
    </div>
  );
}
