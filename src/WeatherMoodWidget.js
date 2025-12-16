import { useEffect, useState } from 'react';
import "./App.css";
import Cloud from "./cloud.png";
import Rain from "./rain.png";
import Sun from "./sun.png";

function WeatherWidget(props) {
  const [pic, setPic] = useState(Sun);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (props.pic === 'Sun') {
      setPic(Sun);
    } else if (props.pic === 'Rain') {
      setPic(Rain);
    } else if (props.pic === 'Cloud') {
      setPic(Cloud);
    }
  }, [props.pic]); 
  const ClickHandle2 = () => {
    setCount(count + 1);
  };

  return (
    <div className="weather-widget">
      <img src={pic} alt={props.pic} className="weather-icon" />
      <p>{props.pic}  {count}</p>
      
      <button onClick={ClickHandle2}>Click me</button>
    </div>
  );
}

export default WeatherWidget;