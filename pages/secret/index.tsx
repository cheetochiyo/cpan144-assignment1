import React, {useState} from "react";
import SecretMessage from "../../components/SecretMessage";

export default function Secret() {
    const [show, setShow] = useState(false); {/*to toggle visibility*/}

    return (
        <div>
            <button onClick={() => setShow(!show)}>
                Click me to see secret message!
            </button>

            {show && <SecretMessage message="Have a good day!" />} {/*props used*/}
        </div>
    );
}