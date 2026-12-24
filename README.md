Weather Report App


A responsive weather report website built for my EMC Week 10 project using React, Tailwind CSS, Axios, React Context API, and the OpenWeatherMap API.
Features
Search for current weather by city name
Display temperature and weather conditions
View humidity, wind speed, atmospheric pressure, and visibility
Responsive glassmorphism-inspired interface
Share weather data between components using React Context API
Handle empty searches and API errors
Tech Stack
React.js (Create React App)
Tailwind CSS v3
Axios for API requests
React Context API (createContext, useContext) for shared state
Lucide React for icons
OpenWeatherMap API for current weather data

Project Structure
src/
  Components/
    Header.jsx
    Searchbar.jsx
    Displaybox.jsx
    Weathercontext.jsx
  App.js
  index.js
  index.css

​
Weather Data
Temperature: degrees Celsius (units=metric)
Humidity: percent
Wind: converted from meters/second to km/h (multiply by 3.6)
Pressure: hPa
Visibility: converted from meters to kilometers (divide by 1000)


Project Context
Created as an EMC Week 10 React project to practice API integration, state management with Context API, responsive styling, and reusable components.
