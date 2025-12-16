import { useEffect, useState } from 'react';
import "./App.css";
import Happy from './happy.png';
import Like from './like.png';
import Love from './Love.png';
import Sad from './sad.png';
function EmojiCounter(props){
    
    console.log("pic is ", props.pic)
    const [pic, setPic] = useState(Love)
    const [count, setCount] = useState(0)

    useEffect(()=>{
        console.log("Function call", props.pic)
        if(props.pic === "Love")
            setPic(Love)
        else if(props.pic === "Like")
            setPic(Like)
        else if(props.pic ==="Sad")
            setPic(Sad)
        else if(props.pic ==="Happy")
            setPic(Happy)
        
    })
    const ClickHandle1= ()=>{
        setCount(count+1)
    }
    return(
        <div className='App'>

            <p>{props.pic}<span></span>
            <button onClick={ClickHandle1}>{count}
            <img src={pic} alt=""/>
            </button>
            </p>
        </div>
    )
}export default EmojiCounter;
