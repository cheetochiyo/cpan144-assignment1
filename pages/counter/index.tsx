import React, {useState} from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>You clicked {count} times</p> {/*displays count to user*/}

            <button onClick={() => setCount(count +1)}>Click me!</button>
        </div>
    );
}