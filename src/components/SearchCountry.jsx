import React, { useContext, useEffect, useState } from 'react'
import { WeatherContext } from './WeatherContext';
import searchIcon from "../assets/images/icon-search.svg"

export default function SearchCountry() {
  const { search, setSearch, setCountryData } = useContext(WeatherContext)

  const [suggestions, setsuggestions] = useState([])

  const fetchSuggestions = async (value) => {
    if (!value) {
      setsuggestions([])
      return
    }

    try {
      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${value}&count=10&language=en&format=json`);

      if (!response.ok) throw Error("Falied to fetch")
      const data = await response.json()
      setsuggestions(data.results || [])
      console.log(data.results)
    } catch (err) {
      console.error(err)
    }
  }


  //it is called when search button is called
  const fetchCountryData = async () => {
    if (!search) return

    try {

      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${search}&count=1&language=en&format=json`);

      if (!response.ok) {
        throw Error("Failed to fetch the data")
      }

      const data = await response.json()

      setCountryData(data.results.map(result => ({
        name: result.name,
        country: result.country,
        latitude: result.latitude,
        longitude: result.longitude,
        country_code: result.country_code,
        timezone: result.timeZone
      })))

      setSearch("")
      setsuggestions([])
    } catch (err) {
      console.error(err)
    }
  }




  return (
    <div className='flex md:flex-row flex-col gap-3 w-70 md:w-[420px] relative'>
      <div className='flex gap-3 w-full bg-[#423f61] p-3 rounded-[10px]'>
        <img src={searchIcon} className='w-5' />
        <input
          className='w-full h-full placeholder:text-[#b7b6c9] bg-[#423f61] outline-0 text-white'
          placeholder='Search for a place...'
          value={search}
          onChange={(e) => {
            const value = e.target.value
            setSearch(value)
            fetchSuggestions(value)
          }}
        />
      </div>

      <button
        className='bg-[#4657d9] p-3 rounded-[10px] text-white cursor-pointer'
        onClick={() => fetchCountryData(search)}
      >
        Search
      </button>

      {suggestions.length > 0 && (
        <div className='absolute w-full md:w-[325px] max-h-48 overflow-auto bg-[#423f61]  shadow-md rounded-md top-full left-0 z-50 mt-1 text-white'>
          {suggestions.map((item, index) => (
            <div
              key={index}
              className='p-2 cursor-pointer hover:bg-[#c2bfd3]'
              onClick={() => {
                setSearch(item.name)
                setsuggestions([])
              }}
            >
              {item.name}, {item.country}
            </div>
          ))}
        </div>
      )}
    </div>

  )
}
