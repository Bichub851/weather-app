import React, { useState } from "react";

function Display() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const searchWeather = async () => {
    

    
      const response = await fetch(`
        https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=c2015d5bcc8fcee3a3d5c45c749377ac&units=metric`
        
      );
      const data = await response.json();
      
      setWeather(data);
    
    }
  return (
    <>
     <div className="row forimage">
      <div className="col-3"></div>
        <div className="col-6">
          <div className="container mt-5 weather-box">
            <h2 className="text-center mb-4 text-white">FIND WEATHER</h2>
    
            
            <div className="d-flex justify-content-center input-group">
              <input
                type="text"
                className="form-control w-50 me-2 color"
                placeholder="Enter city name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
              <button className="btn btn-success me-3 btn btn-weather" onClick={searchWeather}>
                Search
              </button>
            </div>
        </div>
          <div className="col-3"></div>
     </div>

       
        {weather && (
         <div className="row ">
          <div className="col-4"></div>
            <div className="col-4">
              
              <div className="card shadow p-5 text-center bg-transparent text-white fontstyle">
                <h4 className="fs-4 pb-3 pt-2 uppercase">{weather.name}</h4>
                <p className="mb-1  fw-bold forsize">🌡️ {weather.main.temp} °C</p>
                <p className="mb-1 fs-4">💧 Humidity: {weather.main.humidity}%</p>
                <p className="mb-1">
                  {weather.weather[0].description}
                </p>
                <p className="mb-3"><i class="fa-solid fa-wind"></i>     {weather.wind.speed} m/s</p>
              </div>
            </div>
            <div className="col-4"></div>
         </div>
        )}
      </div>
    </>
  );
}

export default Display;
