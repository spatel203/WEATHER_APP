import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import cloud from "../images/cloud.png";
import rain from "../images/rain.png";
import clear from "../images/clear.png";
import wind from "../images/wind.png";
import err from "../images/search.png";


function MyApp() {
  const [search, setSearch] = useState("");
  const [data,setData] =useState("");
  const [error,setError]= useState("");
  const API_KEY = "b5fca56ea6fbd06837be62b2c592aac5";
  const API ="https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}";

  const handleInput = (e) => {
    setSearch(e.target.value);
    console.log(search);
  };

  const MyFun = async () => {
    const get = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`
    );
    const jsonData = await get.json();
    console.log(jsonData);
    setData(jsonData)
    if(search == ""){
      // alert("Enter name")
      setError("Please enter name!")
    }
    else if(jsonData.cod =='404'){
      setError("Please enter valid name!")
    }else{
      setError("")
    }
    setSearch("");
  };

  useEffect(() => {
    MyFun();
  }, []);

  return (
    <>
      <div className="container">
        <div className="inputs">
          <input
            value={search}
            placeholder="Enter City/Country"
            onChange={handleInput}
          ></input>
          <button onClick={MyFun}>Search</button>
        </div>
        <div>
          {
            error ?
            <div className="errorPage">
              <p>{error}</p>
              <img src={err}/>
            </div>:""
          }
        </div>
        <div>
          {
            data && data.weather ?
            <div className="weathers">
              <h2 className="cityName">{data.name}</h2>
              <img src={data.weather[0].main == "Clouds"? cloud: ""}/>
              <img src={data.weather[0].main == "Rain"? rain: ""}/>
              <img src={data.weather[0].main == "Clear"? clear: ""}/>
              <img src={data.weather[0].main == "wind"? wind: ""}/>
              <img src={data.weather[0].main == "haze"? err: ""}/>   
              <h2 className="temprature">{Math.trunc(data.main.temp)}°C</h2>
              <p className="climate">{data.weather[0].description}</p>
            </div>:null
          }
        </div>
      </div>
    </>
  );
}

export default MyApp;
