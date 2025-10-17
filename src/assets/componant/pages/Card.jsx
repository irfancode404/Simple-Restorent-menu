
const Card = ({data}) => {
   console.log(data);
   const Myoders = () => {
     alert("Oders Added");
   }
   return(
    <>
      <h1 className="text-5xl border-0 p-4 flex justify-center items-center m-2 text-pink-400"> Hello Family Wellcome to our Restorent</h1>
      <div className="border-0 m-2 h-200 flex justify-flex-start flex-wrap ">
        {data.map((items) => {
          const { id, image ,catagray,Name} = items;
          return(
            <>
               <div className="border-0 w-100 m-2 h-130 p-2 shadow-2xl" key={id}>
              <div className="border-0 m-2 h-70 w-90 flex justify-center items-center p-2">
                <img src={image} alt="" />
              </div>
              <h1 className="m-2 text-4xl">{catagray}</h1>
              <h1 className="m-2">{Name}</h1>
              <h1 className="m-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam, facilis!</h1>
              <h1 className="m-2 border-0 p-3 flex justify-end items-center">
                <button className="border-0 p-2 cursor-pointer rounded-4xl bg-red-400 text-amber-50" onClick={() => Myoders()}>Order</button>
              </h1>
          </div>
            </>
          )
        })}
      </div>
    </>
   )
}

export default Card
