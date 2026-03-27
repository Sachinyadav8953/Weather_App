import { useState } from "react";
import emailjs from "emailjs-com";
import { TextField, Button } from "@mui/material";
import "./SearchBox.css";

export default function Email({City,Result}) {
  const [email, setEmail] = useState("");

  const handleSendEmail = () => {
    if (!Result || !City) {
      alert("Weather data not available yet");
      return;
    }
    if (!email) {
      alert("Please enter your email");
      return;
    }
    emailjs.send(
      "service_hhontju",
      "template_i60m967",
      {
        city: City,
        temp: Result.temp,
        feelsLike: Result.feelsLike,
        humidity: Result.humidity,
        weather: Result.weather,
        to_email: email
      },
      "rRGoqPiAMbwhr3H-W"
    )
    .then(() => alert("Email sent"))
    .catch(() => alert("Email failed"));
  };

  return (
    <>
      <div className="email">
        <TextField
          label="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button variant="contained" onClick={handleSendEmail}>
          Send Email
        </Button>
      </div>
    </>
  );
}