import logo from "../assets/images/logo.svg"
import dropDownIcon from "../assets/images/icon-dropdown.svg"
import settingsIcon from "../assets/images/icon-units.svg"
import Units from "./Units"
import { useContext } from "react"
import { WeatherContext } from "./WeatherContext"
import { toggleProperty } from "./HelperFunctions"

export default function () {

  const { toggleData, setToggleData } = useContext(WeatherContext)


  const toggleUnitsFunction = () => {
    setToggleData(prev => toggleProperty(prev, "toggleUnitsButton"))
  }

  return (
    <div className=" w-full flex justify-between items-center p-4  ">
      <img src={logo} />
      <div className="flex gap-2 text-white bg-[#423f61] px-4 py-2 rounded-sm cursor-pointer shadow-md relative" onClick={toggleUnitsFunction}>
        <img src={settingsIcon} />
        <p>Units</p>
        <img src={dropDownIcon} />
        { /*------------------UNITS--------------------*/}
        <Units toggleUnits={toggleData.toggleUnitsButton} />
      </div>



    </div>
  )
}
