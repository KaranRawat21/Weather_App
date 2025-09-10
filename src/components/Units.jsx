import React, { useContext } from 'react'
import Button from './Button'
import { WeatherContext } from './WeatherContext'

export default function Units({ toggleUnits }) {

  const sections = [
    {
      title: "Temperature",
      key: "temperature",
      options: [
        { label: "Celsius(°C)", value: "celsius" },
        { label: "Fahrenheit(°F)", value: "fahrenheit" }
      ]
    },
    {
      title: "Wind Speed",
      key: "wind",
      options: [
        { label: "km/h", value: "kmh" },
        { label: "mph", value: "mph" }
      ]
    },
    {
      title: "Precipitation",
      key: "precipitation",
      options: [
        { label: "Millimeters (mm)", value: "mm" },
        { label: "Inches (in)", value: "in" }
      ]
    }
  ]


  const { unitValues, setUnitValues } = useContext(WeatherContext)

  const toggleSystem = () => {
    setUnitValues(prev =>
      prev.system === "metric"
        ? {
          ...prev,
          system: "imperial",
          temperature: "fahrenheit",
          wind: "mph",
          precipitation: "in"
        }
        : {
          ...prev,
          system: "metric",
          temperature: "celsius",
          wind: "kmh",
          precipitation: "mm"
        }
    )
  }


  const updateUnit = (key, value) => {
    setUnitValues(prev => ({
      ...prev,
      [key]: value
    }))
  }


  return (
    <div className={`w-50 h-[420px] bg-[#25253f] border border-[#3b395c] p-2 text-sm rounded-xl absolute text-white right-0 transform translate-y-10 shadow-lg flex flex-col gap-2 transition-all duration-300 ease-in-out origin-top z-50
     ${toggleUnits ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"}
  `}>


      <Button
        buttonName={unitValues.system === "metric" ? "Switch to Imperial" : "Switch to Metric"}
        bgColor={true}
        onClick={toggleSystem} />

      {sections.map((section, index) => (
        <React.Fragment key={section.key}>
          <h2 className='text-[#bec5d7]'>{section.title}</h2>
          {section.options.map(opt => (
            <Button
              key={opt.value}
              selected={unitValues[section.key] === opt.value}
              buttonName={opt.label}
              bgColor={unitValues[section.key] === opt.value}
              onClick={() => updateUnit(section.key, opt.value)}
            />
          ))}
          {index < sections.length - 1 && <hr className='text-[#9a9bb0]' />}
        </React.Fragment>
      ))}

    </div>
  )
}
