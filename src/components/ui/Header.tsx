export function Header() {
  return (
    <header className="bg-gray-800 text-white py-6 px-4 shadow-lg">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/logo.png"
            alt="MORE IS MORE! AGENCY"
            className="h-16 w-16 object-contain"
          />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">MORE CALL SHEET</h1>
            <p className="text-gray-300 text-lg">Call Sheet Generator</p>
          </div>
        </div>
        <img
          src="/logo.png"
          alt="MORE IS MORE! AGENCY"
          className="h-12 w-12 object-contain opacity-50 hidden md:block"
        />
      </div>
    </header>
  );
}
