import { useContext } from "react"
import dropDownIcon from "../assets/images/icon-dropdown.svg"
import { WeatherContext } from "./WeatherContext"
import { toggleProperty } from "./HelperFunctions"
import DaysComponent from "./DaysComponent"
import { useState } from "react"


export default function MainSection2() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const [selectedDay, setSelectedDay] = useState(today)

  const { toggleData, setToggleData, weatherData, getHour, getIcon, unitValues, cToF } = useContext(WeatherContext)

  const toggleDaysButtonFunction = () => {
    setToggleData(prev => toggleProperty(prev, "toggleDaysButton"))
  }

  const getLongDayName = (isoDateTime) => {
    const date = new Date(isoDateTime);
    return date.toLocaleDateString("en-US", { weekday: "long" });
  };

  const filteredHours = weatherData?.hourly
    ? weatherData.hourly.time.map((time, index) => ({
      time,
      temp: weatherData.hourly.temperature_2m[index],
      code: weatherData.hourly.weathercode[index]
    }))
      .filter(item => getLongDayName(item.time) === selectedDay)
    : [];


  return (
    <div className=' md:w-[35%] bg-[#423f61] rounded-xl md:h-[560px]'>
      <div className="flex justify-between mt-2 p-4 items-center">
        <p className="text-[20px] font-medium">Hourly forecast</p>
        <div className="flex gap-2 text-white bg-[#5f5d7d] px-4 py-2 rounded-sm cursor-pointer shadow-md relative" onClick={toggleDaysButtonFunction}>
          <p>{selectedDay}</p>
          <img src={dropDownIcon} />

          {/*----------Toggle days section---------- */}
          <DaysComponent toggleDaysButton={toggleData.toggleDaysButton} selectedDay={selectedDay} setSelectedDay={setSelectedDay} />

        </div>
      </div>

      <div className="p-2 flex flex-col gap-3 overflow-y-auto h-[480px] ">

        {weatherData ?
          filteredHours.map((hour) => (
            <div key={hour.time} className="flex justify-between items-center bg-[#555374] rounded-xl shadow-md">
              <div className="flex items-center">
                <img className="w-14" src={getIcon(hour.code)} />
                <p>{getHour(hour.time)}</p>
              </div>
              <h1 className="pr-4 font-medium text-[#c6c5d7]">{unitValues?.temperature === "celsius" ? Math.round(hour.temp) : Math.round(cToF(hour.temp))}°</h1>
            </div>
          ))
          : [1, 2, 3, 4, 5, 6, 7].map(num => (
            <div key={num} className="bg-[#555374] rounded-xl shadow-md w-full h-20"></div>
          ))
        }

      </div>
    </div>
  )
}
