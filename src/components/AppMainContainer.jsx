import Header from "./Header"
import MainContainer from "./MainContainer"
import SearchCountry from "./SearchCountry"


export default function AppMainContainer() {
  return (
    <div className=' flex-col flex items-center md:w-[80%] md:max-w-[1300px] h-full'>
      <Header />
      <h1 style={{ "fontFamily": "Bricolage Grotesque" }} className="text-white font-medium text-4xl my-6 flex justify-center w-full text-center p-2 ">How's the sky looking today?</h1>
      <SearchCountry />
      <MainContainer />
    </div>
  )
}
