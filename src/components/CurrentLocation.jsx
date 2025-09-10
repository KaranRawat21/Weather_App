import { useContext, useEffect, useState } from "react";
import { WeatherContext } from "./WeatherContext";

export default function CurrentLocation() {

  const { setLocation } = useContext(WeatherContext)



  useEffect(() => {
    getLocation();

  }, [])


  return (
    <div>CurrentLocation</div>
  )
}
