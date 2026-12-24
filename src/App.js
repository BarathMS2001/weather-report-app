
import { WeatherProvider } from "./Components/Weathercontext";
import Header from "./Components/Header";
import Weatherdisplay from "./Components/Weatherdisplay";

function App() {
    return (
        <WeatherProvider>
          <Header/>

            <Weatherdisplay/>

        </WeatherProvider>
    );
}

export default App;