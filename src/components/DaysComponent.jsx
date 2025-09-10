import { useState } from "react"
import Button from "./Button"

export default function DaysComponent({ toggleDaysButton, selectedDay, setSelectedDay }) {


  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

  const SetDayFunction = (clickedIndex) => {
    setSelectedDay(days[clickedIndex])
  }

  return (
    <div className={`w-50 bg-[#25253f] absolute right-0 translate-y-10 p-2 rounded transition-all origin-top ease-in-out duration-300
    ${toggleDaysButton ? "transform scale-100 opacity-100" : "transform scale-95 opacity-0 pointer-events-none"}`}>
      {
        days.map((day, index) => (
          <Button
            key={index}
            bgColor={selectedDay === day}
            buttonName={day}
            onClick={() => SetDayFunction(index)} />
        ))
      }
    </div>
  )
}
