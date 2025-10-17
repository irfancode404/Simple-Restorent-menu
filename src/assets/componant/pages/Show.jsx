import { useState } from "react"
import Card from "./Card"
import DataApi from "./DataApi";
import Navbar from "./Navbar";

const unique = [
   ...new Set(
      DataApi.map((Alldata) => {
         return Alldata.catagray
      })
   )
]
console.log(unique);
const Show = () => {

 let [data,setdata] = useState(DataApi);
 const [allbtn] = useState(unique);
  const breakFun = (Alldata) => {
    let updated = DataApi.filter((mydata) => {
       return Alldata === mydata.catagray
    })
    setdata(updated)
  }
  
  return (
    <>
      <Navbar breakFun={breakFun} allbtn={allbtn} setdata={setdata}/>
      <Card data={data}/>
    </>
  )
}

export default Show