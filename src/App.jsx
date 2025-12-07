import { useState } from 'react';
import { Calendar, Sun } from 'lucide-react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { fetchWeatherData } from './services/weatherService';

export default function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const formatDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  const handleSearch = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    
    const { data, error: fetchError } = await fetchWeatherData(city);
    
    if (fetchError) {
      setError(fetchError);
      setWeather(null);
    } else {
      setWeather(data);
      setCity('');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600 p-3 sm:p-4 md:p-6 lg:p-8 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-4 sm:mb-6 lg:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-3">
            Weather Forecast
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/80 flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
            {formatDate()}
          </p>
        </div>

        <SearchBar 
          city={city} 
          setCity={setCity} 
          onSearch={handleSearch} 
          loading={loading} 
        />

        {loading && <LoadingSpinner />}
        {error && <ErrorMessage error={error} />}

        {weather && !loading && (
          <div>
            <WeatherCard weather={weather} />
            <WeatherDetails weather={weather} />
          </div>
        )}

        {!weather && !loading && !error && (
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 md:p-10 border border-white/20 text-center">
            <Sun className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-300 mx-auto mb-4 sm:mb-6" />
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 sm:mb-3">
              Welcome to Weather Forecast
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-white/80 mb-4 sm:mb-6">
              Search for any city to get current weather information
            </p>
            <div className="bg-yellow-500/20 backdrop-blur border border-yellow-300/30 rounded-xl p-3 sm:p-4 text-left">
              <p className="text-xs sm:text-sm md:text-base text-white">
                <strong className='mx-130 text-2xl'>LIVE</strong>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}