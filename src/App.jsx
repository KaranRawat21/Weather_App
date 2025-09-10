import { useEffect, useState } from "react";
import { WeatherContext } from "./components/WeatherContext";
import AppMainContainer from "./components/AppMainContainer";
import WeatherData from "./components/WeatherData";
import { icons } from "./icons"


export default function App() {
  const [search, setSearch] = useState("");
  const [countryData, setCountryData] = useState(null)
  const [weatherData, setWeatherData] = useState(null);
  const [location, setLocation] = useState({
    lat: null,
    lon: null
  })

  const [toggleData, setToggleData] = useState({
    toggleUnitsButton: false,
    toggleDaysButton: false,
  });
  const [unitValues, setUnitValues] = useState(
    {
      system: "metric",         // or "imperial"
      temperature: "celsius",   // or "fahrenheit"
      wind: "kmh",              // or "mph"
      precipitation: "mm"       // or "in"

    }
  )


  const getDayName = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  const getHour = (isoDateTime) => {
    const date = new Date(isoDateTime);
    return date.toLocaleTimeString("en-US", { hour: "numeric", hour12: true });
  };

  const getIcon = (weatherCode) => {
    const item = icons.find(curr => curr.code === weatherCode);
    return item ? item.icon : 0;
  }

  // Kilometers per hour → Miles per hour
  function kmhToMph(kmh) {
    return kmh * 0.621371;
  }

  // Celsius → Fahrenheit
  function cToF(celsius) {
    return (celsius * 9 / 5) + 32;
  }

  // Millimeters → Inches
  function mmToIn(mm) {
    return mm * 0.0393701;
  }

  //get current location
  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        })
      }, (error) => console.log(error));
    } else {
      console.log("information is unavailable!!")
    }
  }

  //get name of the location
  const getLocationName = async (lat, lon) => {
    try {
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
      );
      const data = await response.json();

      if (data) {
        setCountryData([
          {
            name: data.city || data.locality || data.principalSubdivision || "Unknown",
            country: data.countryName,
            latitude: lat,
            longitude: lon,
            country_code: data.countryCode,
            timezone: data.localTimeZone?.name || "",
          },
        ]);
        setSearch(data.city || data.locality || data.principalSubdivision || "");
      } else {
        throw new Error("Location not found");
      }
    } catch (err) {
      console.error("Failed to get location name:", err);
    }
  };




  useEffect(() => {
    getLocation();
  }, [])

  useEffect(() => {
    if (location.lat && location.lon) {
      getLocationName(location.lat, location.lon);
    }
  }, [location]);


  return (
    <WeatherContext.Provider
      value={{
        search,
        setSearch,
        countryData,
        setCountryData,
        weatherData,
        setWeatherData,
        toggleData,
        setToggleData,
        unitValues,
        setUnitValues,
        getDayName,
        getHour,
        getIcon,
        kmhToMph,
        cToF,
        mmToIn,
        location,
        setLocation,
        getLocation
      }}>
      <div className="bg-[#02012b] w-full h-full flex justify-center">
        <AppMainContainer />
      </div>
      <WeatherData />
    </WeatherContext.Provider>
  )

}