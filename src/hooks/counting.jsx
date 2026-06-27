import { useState } from "react"; 

export default  () => {
    let [count, setCount] = useState(0);

    let [ toggleState, toggler ] = useState(false);

    let [ stack, updateStack ]= useState([]);

    if(stack.length < 20)
        setTimeout(()=>{
            updateStack( [...stack, '#'] )
        }, 2000);


    return (
        <div>
            <h1>Count: {count}</h1>

            <button onClick={() => setCount(++count)}>
                ++
            </button>

            <button onClick={() => setCount(count===0?count : --count)}>
                --
            </button>

            <button onClick={() => setCount(0)}>
                0
            </button>

            <ul></ul>

            <button onClick={() => toggler(!toggleState)}>
                { toggleState ? "ON" : "OFF" }
            </button>

            <h1>ProgressBar</h1>
            {stack}
     
        </div>
    );
}
