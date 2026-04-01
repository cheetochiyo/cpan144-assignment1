import React, {useState} from "react";

export default function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div>
            <h1>Contact Form</h1>
            {/*Conditional rendering and event handlers*/}
            
            {submitted ? (
                <p>We will contact you soon {name}!</p>
            ) : (
                <form onSubmit={handleSubmit}>
                    <label>
                        Name:
                        <input type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)} required />
                    </label>
                    <label>
                        Email:
                        <input type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} required />
                    </label>
                    <button type="submit">Submit</button>
                </form>
            )}
        </div>
    );
}