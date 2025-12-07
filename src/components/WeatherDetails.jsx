import { Droplets, Wind, Gauge, Eye } from 'lucide-react';

export default function WeatherDetails({ weather }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
      <div className="bg-white/10 backdrop-blur rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 border border-white/20">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <Droplets className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white/70" />
          <span className="text-xs sm:text-sm md:text-base text-white/70">Humidity</span>
        </div>
        <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
          {weather.main.humidity}%
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 border border-white/20">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <Wind className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white/70" />
          <span className="text-xs sm:text-sm md:text-base text-white/70">Wind</span>
        </div>
        <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
          {weather.wind.speed}
        </p>
        <p className="text-xs sm:text-sm text-white/60">m/s</p>
      </div>

      <div className="bg-white/10 backdrop-blur rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 border border-white/20">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <Gauge className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white/70" />
          <span className="text-xs sm:text-sm md:text-base text-white/70">Pressure</span>
        </div>
        <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
          {weather.main.pressure}
        </p>
        <p className="text-xs sm:text-sm text-white/60">hPa</p>
      </div>

      <div className="bg-white/10 backdrop-blur rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 border border-white/20">
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <Eye className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white/70" />
          <span className="text-xs sm:text-sm md:text-base text-white/70">Visibility</span>
        </div>
        <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
          {(weather.visibility / 1000).toFixed(1)}
        </p>
        <p className="text-xs sm:text-sm text-white/60">km</p>
      </div>
    </div>
  );
}