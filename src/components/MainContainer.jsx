import React from 'react'
import MainSection1 from './MainSection1'
import MainSection2 from './MainSection2'

export default function MainContainer() {
  return (
    <div className='text-white w-full h-full my-2 p-4 md:flex md:flex-row gap-4'>
      <MainSection1 />
      <MainSection2 />
    </div>
  )
}
