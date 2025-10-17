import React from 'react'
import DataApi from './DataApi'
const Navbar = ({breakFun , allbtn ,setdata}) => {
    const Alldata = () => {
      let up = DataApi.filter((alldata) => {
         return alldata
      })
      setdata(up)
   }
  return (
    <>
    <div className="border-0 m-2 h-25 flex justify-center items-center">
       <div className="border-0 h-20 w-200 flex justify-evenly items-center rounded-2xl shadow-2xl text-black">
             {allbtn.map((curEle) => {
              return(
                <>
                    <button className="cursor-pointer hover:border-0 p-3 hover:bg-pink-400 hover:text-amber-50 transition-colors rounded-2xl" onClick={() => breakFun(curEle)}>{curEle}</button>
                </>
              )            
             })}
             <button className="cursor-pointer hover:border-0 p-3 hover:bg-pink-400 hover:text-amber-50 transition-colors rounded-2xl" onClick={() => Alldata("All")}>All</button>
       </div>
    </div>
    </>
  )
}

export default Navbar
