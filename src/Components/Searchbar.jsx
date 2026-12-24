import { MapPin, Search } from "lucide-react";
import { useState, useContext } from "react";
import axios from "axios";
import { WeatherContext } from "./Weathercontext";

function Searchbar() {

    const [city, setCity] = useState("");

    const { setWeatherData } = useContext(WeatherContext);


    function Handlecity(event) {
        setCity(event.target.value);
    }

    function Getweather() {

        if (city.trim() === "") {
            alert("Please enter a city name");
            return;
        }

        var Weather = axios(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=dc5246a5349f423f50ad13a62ffe7867&units=metric`
        );

        Weather.then(function(success) {
            setWeatherData(success.data);
            console.log(success.data);
        }).catch(function(error) {
            console.log("Error:", error.response?.data);
        });

    }

    return (
        <div className="flex items-center bg-white/90 rounded-full p-1.5 w-full max-w-2xl mx-auto shadow-lg mt-2">

            <MapPin
                size={26}
                className="text-[#34558F] ml-4 shrink-0"
                strokeWidth={2.5}
            />

            <input
                value={city}
                onChange={Handlecity}
                type="text"
                placeholder="Enter city name (e.g., Chennai)"
                aria-label="City name"
                className="flex-1 min-w-0 bg-transparent text-lg outline-none px-4 py-2 text-[#102B59] placeholder:text-gray-500"
            />

            <button
                onClick={Getweather}
                type="button"
                className="bg-[#6236E8] text-white p-2 rounded-full hover:bg-[#7955F0] hover:scale-105 transition-all duration-300 cursor-pointer px-4"
            >
                <Search size={24} strokeWidth={2.5} />
            </button>

        </div>
    );
}

export default Searchbar;