import React, { useState } from 'react';
import axios from 'axios';

const App = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const sendMail = async () => {
        try {
            const res = await axios.post(
                "http://localhost:5000/send-mail",
                {
                    email,
                    message
                }
            );

            alert(res.data.message);
        } catch (error) {
            alert("Error sending mail");
            console.log(error);
        }
    };

    return (
        <div>
            <h1>Nodemailer Demo</h1>

            <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
                type="text"
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />

            <br /><br />

            <button onClick={sendMail}>
                Send Email
            </button>
        </div>
    );
};

export default App;