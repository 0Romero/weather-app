export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative">
        <div className="w-24 h-24 border-8 border-blue-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-24 h-24 border-8 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <span className="text-4xl animate-pulse">☁️</span>
        </div>
      </div>
      <div className="mt-8 text-center">
        <p className="text-xl font-semibold text-gray-700 mb-2">
          Carregando previsão do tempo...
        </p>
        <p className="text-sm text-gray-500">
          Aguarde alguns instantes
        </p>
      </div>
      <div className="flex gap-2 mt-6">
        <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
}