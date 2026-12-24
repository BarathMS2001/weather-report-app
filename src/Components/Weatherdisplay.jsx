import background from "../images/background.png"
import Displaybox from "../Components/displaybox";
import Searchbar from "./Searchbar";

function Weatherdisplay(){
    return (
        <div className=" text-center p-5 min-h-screen bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: `url(${background})` }}>
        <h1 className="text-4xl font-medium text-white">Check Weather Anywhere</h1>
        <h1 className="mt-3 text-white">Get real-time Weather updates for any city</h1>
        <Searchbar/>
        <Displaybox/>

        
        </div>
    )
}
export default Weatherdisplay