import { useReducer } from "react"

const Reduser = (state,action) => {
  if(action.type === "INC" && state < 10){
    state += 1;
  }
  if(action.type === "Reset"){
    state = 0;
  }
  if(action.type === "DIC" && state > 0){
    state -= 1;
  }
  return state
}

const Hooks = () => {
  const Curdata = 0;
  const [state,dispatch] = useReducer(Reduser,Curdata);
  return ( 
    <>
    <div className='border-0 h-screen flex justify-center items-center bg-yellow-50'>
        <div className='border-0 h-80 w-100 flex justify-center items-center flex-col shadow-2xl rounded-2xl bg-white'>
            <h1 className='text-center p-2 text-4xl'>{state}</h1>
            <div className='border-0 h-40 w-80 flex justify-evenly items-center'>
               <button className='border-0 w-25 h-15 cursor-pointer text-2xl text-amber-50 bg-red-500 rounded-2xl' onClick={() => dispatch({type : "INC"})}>+</button>
               <button className='text-gray-700 cursor-pointer' onClick={() => dispatch({type : "Reset"})}>Reset</button>
               <button className='border-0 w-25 h-15 cursor-pointer text-2xl text-amber-50 bg-green-400 rounded-2xl' onClick={() => dispatch({type : "DIC"})}>-</button>
            </div>
        </div>
    </div>
    </>
  )
}

export default Hooks
