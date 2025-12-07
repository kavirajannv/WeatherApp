import { MapPin } from 'lucide-react';
import { getWeatherIcon } from '../utils/weatherIcons';

export default function WeatherCard({ weather }) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 border border-white/20 mb-6">
      <div className="text-center mb-6 sm:mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-white/80" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            {weather.name}, {weather.sys.country}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        <div className="bg-white/10 backdrop-blur rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/20 text-center">
          <div className="flex justify-center mb-4 sm:mb-6">
            {getWeatherIcon(weather.weather[0].main)}
          </div>
          <p className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-2 sm:mb-4">
            {Math.round(weather.main.temp)}°C
          </p>
          <p className="text-lg sm:text-xl md:text-2xl text-white/90 capitalize mb-2 sm:mb-3">
            {weather.weather[0].description}
          </p>
          <p className="text-base sm:text-lg text-white/70">
            Feels like {Math.round(weather.main.feels_like)}°C
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/20 flex flex-col justify-center">
          <div className="space-y-4 sm:space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-base sm:text-lg md:text-xl text-white/70">High</span>
              <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                {Math.round(weather.main.temp_max)}°C
              </span>
            </div>
            <div className="h-px bg-white/20"></div>
            <div className="flex justify-between items-center">
              <span className="text-base sm:text-lg md:text-xl text-white/70">Low</span>
              <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                {Math.round(weather.main.temp_min)}°C
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}