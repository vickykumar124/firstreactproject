// import { useState } from 'react'
// //import './App.css'

// function App() {
// const [value,setvalue] =useState("");
// const [weatherObj,setweatherObj]=  useState({
//  temp:"_ _",
//  location:"_ _",
//  Date:"- -",
// Time:"- -",
// Day:"- -",
// condition:"_ _",

// src:null
// });
 
// async function fetchweather(location){
  
//     const url = `http://api.weatherapi.com/v1/current.json?key=6fc74cf82bc44773a8a171855241407&q=${location}&aqi=no`
//     // fetch -> inbuilt function to get http response from a server
//     const response = await fetch(url);
//     if (response.status == 400) {
//       alert("location is invalid");
//       return null;
//     } else if (response.status == 200) {
//       const json = await response.json();
//       return json;
//     }
// }
// const handleclick = async () =>{
//  // console.log("Button Clicked");
//   //get the value of location
//      // get the value of the location
//     if (value != "") {
//       // you need to make the request
//       const data = await fetchweather(value);
//       if (data == null) {
//         alert("no data found for this location");
//         return;
//       }
//         // after getting the data -> data extract 
//       const temp = data.current.temp_c;
//       const location = data.location.name;
//       const timeData = data.location.localtime;
//       const [date, time] = timeData.split(" ");
//       const iconLink = data.current.condition.icon;
//       const condition = data.current.condition.text;
//       const day = new Date(date).toLocaleDateString("en-US", { weekday: "long" });
     
//           // update the state 
//       let newobj = {
//         "temp": temp,
//         "location": location,
//         "Date": date,
//         "Time": time,
//         "Day":day,
//         "condition": condition,
//         "src": iconLink
//       }
//       setweatherObj(newobj);
//     }
  
//     else {
//       alert("Location can't be empty")
//     }
// }
    
  

// const handleInput = (e) => {
//   setvalue(e.target.value)
// }



//   return (
//     <>
// <header className="h-[150px] bg-[#2c3e50] flex justify-center items-center">
//         <div id="input-container" className="w-[60%] flex justify-between">
//           {/* <h1 className="text-red-500">test color</h1> */}
//           <input
//             type="text"
//             name=""
//             id=""
//             placeholder="Enter Location"
//            className="text-white text-lg bg-transparent outline-none py-4 px-0px   border-b-2 border-white w-[84%] border-b-solid"    onChange={handleInput}/>
//           <button id="search" className="bg-[#44ad96] text-[1.1rem] text-white border-none cursor-pointer p-4 px-8"   onClick={handleclick} >
//     Search</button>
//         </div>
//       </header>
     
//       <main className="h-[calc(100vh-150px)] flex items-center justify-center text-white bg-[#01161E]">
//         <div id="weather-container" className=" flex gap-4 items-center h-20">
  
    
//           <div id="temprature">{weatherObj.temp}°C</div>

//           <div id="location-date">
//             <div id ="location" className="text-[2rem] mb-[1.6rem] text-white-500 " >{weatherObj.location}</div>
//             {/* <h1 className='text-red-500'>red</h1> */}
//              <span id="time">{weatherObj.Time}</span>
//             <span id="Date">{weatherObj.Date}</span>
//              {/* <span id="Day">{weatherObj.Day}</span> */}
//           </div>

//           {/* <div><span id="Day">{weatherObj.Day}</span></div> */}
          

//           <div id="weather-state">
//             <img
//               src={weatherObj.src}
//               id="emoji"
//               alt=""
//             />
//             <div id="condition" className="text-center">{weatherObj.condition}</div>
//           </div>
          
//         </div>
//       </main>


//     </>
//   )
// }

// export default App



import { useState, useEffect } from 'react'

function App() {
  const [value, setvalue] = useState("");
  const [weatherObj, setweatherObj] = useState({
    temp: "_ _",
    location: "_ _",
    Date: "- -",
    Time: "- -",
    Day: "- -",
    condition: "_ _",
    src: null
  });
  const otherCities = ["Delhi", "Kolkata", "Mumbai","Bihar"];
const [allWeather, setAllWeather] = useState([]);


  const API_KEY = "6fc74cf82bc44773a8a171855241407";

  // ✅ Function to fetch weather data (already perfect)
  async function fetchweather(location) {
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${location}&aqi=no`;
    const response = await fetch(url);
    if (response.status == 400) {
      alert("Location is invalid");
      return null;
    } else if (response.status == 200) {
      const json = await response.json();
      return json;
    }
  }

  // ✅ Handle Search Button
  const handleclick = async () => {
    if (value != "") {
      const data = await fetchweather(value);
      if (data == null) {
        alert("No data found for this location");
        return;
      }
      updateWeatherState(data);
    } else {
      alert("Location can't be empty");
    }
  };

  // ✅ Update State Function (used by both search & geolocation)
  function updateWeatherState(data) {
    const temp = data.current.temp_c;
    const location = data.location.name;
    const timeData = data.location.localtime;
    const [date, time] = timeData.split(" ");
    const iconLink = data.current.condition.icon;
    const condition = data.current.condition.text;
    const day = new Date(date).toLocaleDateString("en-US", { weekday: "long" });

    let newobj = {
      temp,
      location,
      Date: date,
      Time: time,
      Day: day,
      condition,
      src: iconLink
    };
    setweatherObj(newobj);
  }

  // ✅ Handle Input Change
  const handleInput = (e) => {
    setvalue(e.target.value);
  };

  // ✅ UseEffect for Auto Geolocation
  useEffect(() => {
    // Ask for permission
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        console.log("📍 youe coordonates:",latitude,longitude);
        const data = await fetchweather(`${latitude},${longitude}`);
        if (data) updateWeatherState(data);
      },
      (error) => {
        console.error("Geolocation Error:", error);
        alert("Unable to fetch your location. Please enter manually.");
      }
    );
  }, []);

  // ✅ Optional: “Use My Location” Button
  const handleLocationClick = () => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const data = await fetchweather(`${latitude},${longitude}`);
        if (data) updateWeatherState(data);
      },
      (error) => {
        alert("Location access denied!");
        console.error(error);
      }
    );
  };

  return (
    <>
      <header className="h-[150px] bg-[#2c3e50] flex justify-center items-center">
        <div id="input-container" className="w-[60%] flex justify-between">
          <input
            type="text"
            placeholder="Enter Location"
            className="text-white text-lg bg-transparent outline-none py-4 border-b-2 border-white w-[84%]"
            onChange={handleInput}
          />
          <button
            id="search"
            className="bg-[#44ad96] text-[1.1rem] text-white border-none cursor-pointer p-4 px-8"
            onClick={handleclick}
          >
            Search
          </button>
          <button
            id="geo-btn"
            className="bg-[#1abc9c] text-white p-4 px-6 ml-2 cursor-pointer"
            onClick={handleLocationClick}
          >
            📍 My Location
          </button>
        </div>
      </header>

      <main className="h-[calc(100vh-150px)] flex items-center justify-center text-white bg-[#01161E]">
        <div id="weather-container" className="flex gap-4 items-center h-20">
          <div id="temprature">{weatherObj.temp}°C</div>

          <div id="location-date">
            <div id="location" className="text-[2rem] mb-[1.6rem]">
              {weatherObj.location}
            </div>
            <span id="time">{weatherObj.Time}</span>
            <span id="Date"> | {weatherObj.Date}</span>
          </div>

          <div id="weather-state">
            <img src={weatherObj.src} id="emoji" alt="" />
            <div id="condition" className="text-center">
              {weatherObj.condition}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
