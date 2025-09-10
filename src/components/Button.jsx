import checkMarkIcon from "../assets/images/icon-checkmark.svg"

export default function Button({ selected, buttonName, bgColor, onClick }) {
  return (
    <button className={`${bgColor === true ? "bg-[#423f61]" : ""} w-full p-2 rounded flex justify-between cursor-pointer hover:bg-[#9d9ac5] transition-all duration-300 ease-in-out`} onClick={onClick}>
      <p>{buttonName}</p>
      {selected === true ? <img src={checkMarkIcon} /> : ""}
    </button>
  )
}
