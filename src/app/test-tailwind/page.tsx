export default function TestTailwind() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">Tailwind Test Page</h1>
        <p className="text-gray-600 mb-4">
          If you can see this page with proper styling, Tailwind CSS is working correctly!
        </p>
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-red-500 h-8 rounded"></div>
          <div className="bg-green-500 h-8 rounded"></div>
          <div className="bg-blue-500 h-8 rounded"></div>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors w-full">
          Test Button
        </button>
      </div>
    </div>
  );
} 