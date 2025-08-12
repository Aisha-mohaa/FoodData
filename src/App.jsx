import { Subscript } from "lucide-react"
import data from "./data"
import { useEffect, useState } from "react"
import axios from "axios"
import { handler } from "tailwindcss-animate"
function App (){
 const[food, setfood] = useState([])
 const [search, setsearch] = useState("")
 const handleReadData = ()=>{
  axios.get(data).then((Response)=>{
    setfood(Response.data)
  })
 }

 const filterData = data.filter((xog)=>{
  const searchData= xog.title.toLowerCase() .includes (search.toLowerCase())
  return searchData
 })

 useEffect(()=>{
  handleReadData()
 },[])


  return <>
  <div className="bg-gray-200">
    <div className="bg-pink-400 text-white py-3">

    <div className="flex justifay justify-around">
      <ul className="flex justify-around gap-20 text-2xl">
       <h1 className="font-bold text-3xl mr-36">food List</h1>
        <li>home</li>
        <li>home</li>
        <li>home</li>
      </ul>
    </div>
    </div>
    <div className="flex justify-around mt-10 ">
      <div>

      
      <h1>Lorem aperiam temporibus commodi ipsum libero. Dolor reprehenderit necessitatibus <br />  natus at corrupti similique minus itaque molestiae nisi molestias quo doloribus <br /> rem inventore magnam eveniet sint pariatur temporibus? <br /> Maiores eius hic iure dolor ducimus aliquid asperiores. </h1>
      <button className="bg-red-700 px-8 py-2 mt-6 text-white rounded-lg ml-4">Book a Table</button>

    </div>
    <div>
      <img className="h-96 w-96 rounded-lg border border-gray-500 mb-3" src="https://www.themealdb.com/images/media/meals/svprys1511176755.jpg" alt="" />
    </div>
  
      </div>
  </div>
   <div>
    <div className=" flex justify-between mt-5">
    <input value={search} onChange={(e)=> setsearch(e.target.value)} className="w-80 h-10 pl-5 rounded-lg ml-10 text-black bg-red-300" type="text" placeholder="Search food" />
    <button className="bg-red-700 px-8 py-2 mt-6 text-white rounded-lg ml-4">Book a Table</button>
    </div>
   </div>

  <div className="grid grid-cols-3 space-y-4 mt-5">
    
    {
   filterData.length >0 ? filterData.map(item => (
  <div key={item.id} className="rounded-lg w-72 h-[420px] border border-gray-600 ml-5 ">
    <img className="h-64 w-72 mt-2 " src={item.img}  />
    <h1 className="text-2xl">{item.title.match >3 ? item.title.substring(0, 3) + "..." : item.title}</h1>
    <div className="flex gap-4">

    <h1 className="text-2xl">{item.ingredients}</h1>
    <h1 className="text-5xl text-red-600">${item.price}</h1>
    </div>
    <button className="bg-red-700 px-8 py-2 mt-2  text-white rounded-lg ml-4">yummyFood</button>
  </div>
))
: <p className="text-3xl font-serif ml-[40%] mt-10">there is no food</p>
}

  </div>




  </> 
}

export default App