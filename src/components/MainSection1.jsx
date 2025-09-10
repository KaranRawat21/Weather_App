import sunnyDayIcon from "../assets/images/icon-sunny.webp"
import bgImgDesktop from "../assets/images/bg-today-large.svg";
import { useContext } from "react";
import { WeatherContext } from "./WeatherContext";
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';


export default function MainSection1() {



  const { weatherData, countryData, getDayName, unitValues, getIcon, kmhToMph, cToF, mmToIn } = useContext(WeatherContext);

  const section1Details = [
    {
      label: "Feels Like",
      value: unitValues?.temperature === "celsius" ? weatherData?.current?.apparent_temperature : cToF(weatherData?.current?.apparent_temperature),
      unit: "°",

    },
    {
      label: "Humidity",
      value: weatherData?.current?.relative_humidity_2m,
      unit: "%"
    },
    {
      label: "Wind",
      value: unitValues?.wind === "kmh" ? weatherData?.current?.wind_speed_10m : kmhToMph(weatherData?.current?.wind_speed_10m),
      unit: unitValues.wind === "kmh" ? "km/h" : "mph"
    },
    {
      label: "Precipitation",
      value: unitValues?.precipitation === "mm" ? weatherData?.current?.precipitation : mmToIn(weatherData?.current?.precipitation),
      unit: unitValues.precipitation === "mm" ? "mm" : "in"
    },
  ]

  const DayDate = (iso) => {
    const date = new Date(iso);

    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    };

    return date.toLocaleDateString("en-US", options)
  }

  return (
    <div className=' md:w-[65%] flex flex-col gap-8'>

      {/*-------------------section1--------*/}
      <div className="w-full flex flex-col gap-5">
        {
          weatherData ? <div
            style={{ backgroundImage: `url(${bgImgDesktop})` }}
            className=" w-full h-[250px] flex md:flex-row flex-col md:justify-between justify-center items-center rounded-4xl bg-cover bg-no-repeat">
            <div className="pl-5 text-center md:text-left">
              <h1 className="text-2xl font-semibold"> {countryData?.[0]?.name
                ? `${countryData[0]?.name}, ${countryData[0]?.country}`
                : "Loading location..."}</h1>
              <p className="text-sm text-[#b0bbf5] font-medium">{DayDate(weatherData?.current?.time)}</p>
            </div>

            <div className="flex items-center md:gap-4 pr-5">
              <img className="md:w-32 w-25" src={getIcon(weatherData?.current.weathercode)} alt="Sunny Icon" />
              <h1 className=" md:w-35 w-30 text-5xl md:text-7xl font-medium text-right md:text-left">
                {
                  unitValues.system === "metric"
                    ? `${Math.round(weatherData?.current?.temperature_2m)}°`
                    : `${Math.round(cToF(weatherData?.current?.temperature_2m))}°`
                }

              </h1>
            </div>
          </div>
            : <div className=" w-full h-[250px] bg-[#423f61] flex items-center justify-center rounded-xl">
              <Box sx={{ display: 'flex' }}>
                <CircularProgress />
              </Box>
            </div>
        }


        <div className="flex gap-2 justify-between flex-wrap">

          {
            section1Details.map(curr => (
              <div key={curr.label} className=" flex-1 min-w-[130px]  bg-[#423f61] rounded-xl p-4 flex flex-col gap-4 md:min-w-0">
                <p className="text-[#c6c5d7]">{curr.label}</p>
                <h2 className="text-xl">{weatherData ? `${Math.round(curr.value)} ${curr.unit}` : "_"}</h2>
              </div>
            ))
          }
        </div>

      </div>


      {/*-------------------section2--------*/}

      <div className="flex flex-col gap-4">

        <h1 className="font-bold">Daily forecast</h1>

        <div className="flex gap-3 flex-wrap">

          {weatherData ?

            weatherData?.daily?.time.map((day, index) => (
              <div key={day + "_" + index} className="bg-[#423f61] flex-1 flex flex-col py-3 items-center rounded-xl min-w-[100px] md:min-w-0">
                <p className="font-medium">{getDayName(day)}</p>
                <img className="w-12" src={getIcon(weatherData?.daily?.weathercode[index])} />
                <div className="flex gap-4">
                  <p className="text-[12px]">{unitValues?.temperature === "celsius" ? Math.round(weatherData?.daily?.temperature_2m_min[index]) : Math.round(cToF(weatherData?.daily?.temperature_2m_min[index]))}°</p>
                  <p className="text-[12px] text-[#cbc8c8]">{unitValues?.temperature === "celsius" ? Math.round(weatherData?.daily?.temperature_2m_max[index]) : Math.round(cToF(weatherData?.daily?.temperature_2m_max[index]))}°</p>
                </div>
              </div>
            ))
            : [1, 2, 3, 4, 5, 6, 7].map(num => (
              <div key={num} className="bg-[#423f61] flex-1 flex py-3 items-center justify-center rounded-xl h-28"></div>
            ))
          }

        </div>
      </div>

    </div >
  )
}


