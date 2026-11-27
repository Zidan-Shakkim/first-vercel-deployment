

import getWeather from "@/lib/weather"
import { Suspense } from "react";

const Weather = async ({searchParams}:{searchParams : Promise<{[key:string]:string | undefined}>})=>{
  const {City} = await searchParams;
  const data = await getWeather(City || "london");
  console.log(data);
  return <div className="flex flex-col gap-4 items-center"> 
    <h1 className="font-bold text-4xl mt-5">Weather Dashboard</h1>

  <div className="bg-emerald-950 p-15 mt-10 rounded-md shadow shadow-emerald-800">
    <form action="" className="flex flex-col">
      <input className="border border-white outline-0 px-3 rounded-md" type="text" name="City"/>
      <button type="submit" className="bg-emerald-500 my-3 rounded-md hover:bg-emerald-600 font-semibold">Search</button>
    </form>
    
      <h3><span className="text-lg font-semibold">City: </span>{data.location.name}</h3>
      <h3><span className="text-lg font-semibold">Region: </span>{data.location.region}</h3>
      <h3><span className="text-lg font-semibold">Country: </span>{data.location.country}</h3>
      <h3><span className="text-lg font-semibold">Temperature: </span>{data.current.temp_c} Celsius</h3>
  </div>
  </div>
}

const Home = ({searchParams}:{searchParams : Promise<{[key:string]:string | undefined}>}) =>{
  return <div>
    <Suspense fallback={<div>Loading...</div>}>
  <Weather searchParams={searchParams}/>
    </Suspense>
  </div>
}

export default Home;