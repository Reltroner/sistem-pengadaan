export default function Topbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex-1 flex">
        {/* Mobile menu button could go here */}
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-gray-700">Prototype Mode</span>
        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">
          US
        </div>
      </div>
    </header>
  );
}
