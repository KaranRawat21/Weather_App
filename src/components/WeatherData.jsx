import React, { useContext, useEffect, useState } from 'react'
import { WeatherContext } from './WeatherContext'

export default function WeatherData() {

  const { countryData, setWeatherData, location, getLocation } = useContext(WeatherContext);

  const [error, setError] = useState(false)

  const fetchWeatherDetails = async (lat, lon) => {
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weathercode,apparent_temperature,precipitation,wind_speed_10m&hourly=temperature_2m,precipitation,weathercode,windspeed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&timezone=auto`);

      if (!response.ok) {
        throw Error("Unable to fetch the data")
      }

      const data = await response.json();
      setWeatherData(data)
      console.log(data)


    } catch (error) {
      setError(true);
      console.error(error)
    }
  }



  useEffect(() => {
    if (countryData && countryData.length > 0) {
      fetchWeatherDetails(countryData[0]?.latitude, countryData[0]?.longitude);
    }
  }, [countryData])


  return (
    <div>

    </div>
  )
}
