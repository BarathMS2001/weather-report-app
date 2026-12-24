import cloudy from "../images/cloudy.png";
function Header() {
    return (
        <div className="flex justify-between items-center p-3 px-10 bg-gradient-to-r from-[#12345C] to-[#294B80] text-white">
            <div className="flex gap-2 items-center">
                <img
                    src={cloudy}
                    alt="Partly Cloudy"
                    className="w-10 h-10"
                />
                <h1 className="text-2xl font-medium">Weather Report</h1>
            </div>

            <div className="hidden md:items-center font-medium md:flex ">
                <button className="hover:bg-[#5075C8] transition-all duration-300 cursor-pointer rounded-full px-6 py-1">Home</button>
                <button className="hover:bg-[#5075C8] transition-all duration-300 cursor-pointer rounded-full px-6 py-1">Forecast</button>
                <button className="hover:bg-[#5075C8] transition-all duration-300 cursor-pointer rounded-full px-6 py-1">About</button>
            </div>
            </div>

    )
}
export default Header