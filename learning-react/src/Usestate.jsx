 import { useState } from "react";
 export default function CounterButton() {
    const [count,setcount]=useState(0);
    function handleClick(){
        setcount(count+1);
    }
    return (
    <button onClick={handleClick}>
        Clicked {count} times
    </button>
    );
}

