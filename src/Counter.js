import { useState } from 'react';
import "./App.css";

function Hook_ControlledButtonState(){

    const ClickHandle=()=>{
        setCount(count +1)
    }
    const [count, setCount] = useState(0);


return(
    <div className='App-header'>
        <h1>Your Count is {count}</h1>
        <button type ="button" onClick={ClickHandle}>Click me</button>
    </div>
)
}export default Hook_ControlledButtonState;