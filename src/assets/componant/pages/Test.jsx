import { useState } from "react"
import TestApi from "./TestApi"
const Test = () => {
let [data,setdata] = useState(TestApi);
   const funall = (mydata) => {
     let up = TestApi.filter((ourdata) => {
       return mydata === ourdata.sex
     })
     setdata(up);
   }
   const alls = () => {
    let up = TestApi.filter((allmy) => {
      return allmy
    })
    setdata(up);
   }
    return(
        <>
        <nav className="border-0 m-2 h-20 flex justify-evenly items-center">
           <button className="cursor-pointer" onClick={() => alls("all")}>All</button>
           <button className="cursor-pointer" onClick={() => funall("Male")}>Male</button>
           <button className="cursor-pointer" onClick={() => funall("Female")}>Female</button>
        </nav>
         {data.map((item) => {
          const {id , Name ,age ,sex} = item
          return(
            <>
              <div className="border-2 w-50 h-40 flex justify-center items-center gap-2 m-2 bg-blue-400 text-white flex-col rounded-2xl">
              <h1> id : {id}</h1>
              <h2> Name : {Name}</h2>
              <h3> Age : {age}</h3>
              <h3> Gender : {sex}</h3>
              </div>
            </>
          )
         })}
        </>
    )
}

export default Test