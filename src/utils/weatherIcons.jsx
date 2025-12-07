import { Cloud, CloudRain, Sun } from 'lucide-react';

export const getWeatherIcon = (main) => {
  switch (main?.toLowerCase()) {
    case 'rain':
    case 'drizzle':
      return <CloudRain className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-blue-400" />;
    case 'clouds':
      return <Cloud className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-gray-300" />;
    case 'clear':
      return <Sun className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-yellow-400" />;
    default:
      return <Cloud className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-gray-300" />;
  }
};