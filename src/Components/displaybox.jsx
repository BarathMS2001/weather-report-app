import { MapPin, Droplet, Wind, Gauge, Eye } from "lucide-react";
import { useContext } from "react";
import { WeatherContext } from "./Weathercontext";

function Displaybox() {

    const { weatherData } = useContext(WeatherContext);

    if (!weatherData) {
        return (
            <p className="text-white text-center mt-6 text-xl">
                Search for a city to view weather details
            </p>
        );
    }

    return (
        <div className="bg-white/40 backdrop-blur-md border border-white/40 rounded-3xl shadow-2xl p-8 max-w-fit mx-auto text-center mt-6 flex flex-col gap-6">

            {/* City */}
            <div className="flex justify-center items-center gap-2 text-center mx-auto">
                <MapPin size={24} color="#102B59" strokeWidth={2.5} />

                <h1 className="text-xl font-bold text-[#102B59]">
                    {weatherData.name}
                </h1>
            </div>

            {/* Middle Card */}
            <div className="flex items-center justify-center gap-5">

                <p className="text-xl text-[#102B59] mt-2 border-r border-white/50 pr-7 md:pr-10">
                    {weatherData.weather[0].description}
                </p>

                <p className="text-xl text-[#102B59] mt-2">
                    {weatherData.main.temp}°C
                </p>

            </div>

            {/* Base Card */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 rounded-3xl p-6 border-t border-white/50">

                {/* Humidity */}
                <div className="flex flex-col items-center text-center border-r border-white/50 pr-5">

                    <Droplet size={24} color="#34558F" strokeWidth={2.5} />

                    <p className="text-lg text-[#102B59] mt-2">
                        Humidity
                    </p>

                    <p className="font-bold text-[#102B59]">
                        {weatherData.main.humidity}%
                    </p>

                </div>

                {/* Wind */}
                <div className="flex flex-col items-center text-center md:border-r md:border-white/50 md:pr-5">

                    <Wind size={24} color="#34558F" strokeWidth={2.5} />

                    <p className="text-lg text-[#102B59] mt-2">
                        Wind
                    </p>

                    <p className="font-bold text-[#102B59]">
                        {(weatherData.wind.speed * 3.6).toFixed(1)} km/h
                    </p>

                </div>

                {/* Pressure */}
                <div className="flex flex-col items-center text-center border-r border-white/50 pr-5">

                    <Gauge size={24} color="#34558F" strokeWidth={2.5} />

                    <p className="text-lg text-[#102B59] mt-2">
                        Pressure
                    </p>

                    <p className="font-bold text-[#102B59]">
                        {weatherData.main.pressure} hPa
                    </p>

                </div>

                {/* Visibility */}
                <div className="flex flex-col items-center text-center">

                    <Eye size={24} color="#34558F" strokeWidth={2.5} />

                    <p className="text-lg text-[#102B59] mt-2">
                        Visibility
                    </p>

                    <p className="font-bold text-[#102B59]">
                        {weatherData.visibility != null
                            ? `${(weatherData.visibility / 1000).toFixed(1)} km`
                            : "N/A"}
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Displaybox;