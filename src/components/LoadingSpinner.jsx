export default function LoadingSpinner() {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl p-8 sm:p-12 border border-white/20 text-center">
      <div className="animate-spin rounded-full h-12 w-12 sm:h-16 sm:w-16 border-4 border-white/30 border-t-white mx-auto"></div>
      <p className="mt-4 text-white text-base sm:text-lg">Loading weather data...</p>
    </div>
  );
}