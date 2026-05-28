import { useState } from "react";
import {
  MessageSquare, Video, Apple, BriefcaseMedical, Scissors,
  Brain, Clock, CalendarDays, Rocket, BadgeCheck,
  Download, Star, Globe, Mail
} from "lucide-react";
import "./ConsultVetPage.css";

import oliver from "../assets/oliver.png";
import kibble from "../assets/kibble.png";
import brush from "../assets/brush.png";
import sarah from "../assets/sarah.png";
import marcus from "../assets/james.png";
import elena from "../assets/elena.png";

export default function ConsultVetPage() {
  const [mode, setMode] = useState("Chat");
  const [issue, setIssue] = useState("General Health");
  const [time, setTime] = useState("Today, 2:30 PM");
  const [started, setStarted] = useState(false);
  const downloadReport = () => {
  const reportText = `
PAWLY MEDICAL REPORT

Pet Name: Oliver
Breed: Golden Retriever
Age: 3 years

Consultation Mode: ${mode}
Issue: ${issue}
Time Slot: ${time}
Amount: $24.00

Post-Session Advice:
1. Incorporate more wet food to increase hydration levels during warmer months.
2. Daily 15-minute gentle grooming sessions to reduce undercoat buildup.

Suggested Products:
- Premium Kibble - $42.00
- Soft-Touch Brush - $18.50
`;

  const blob = new Blob([reportText], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "Oliver-Medical-Report.txt";
  a.click();

  URL.revokeObjectURL(url);
};

  return (
    <main className="vetPage">
      <section className="vetHero">
        <b>PROFESSIONAL CARE</b>
        <h1>
          Expert vet care,<br />
          <span>right on your rug.</span>
        </h1>
        <p>
          Choose your preferred consultation method and get instant access to licensed
          veterinarians specialized in pet wellness and emergency care.
        </p>
      </section>

      <section className="vetBooking">
        <div className="vetLeft">
          <div className="chooseCard">
            <h2><span>1</span> Choose Mode</h2>

            <button
              className={mode === "Chat" ? "active" : ""}
              onClick={() => setMode("Chat")}
            >
              <MessageSquare />
              <div>
                <h3>Chat 💬</h3>
                <p>INSTANT MESSAGING</p>
              </div>
            </button>

            <button
              className={mode === "Video" ? "active" : ""}
              onClick={() => setMode("Video")}
            >
              <Video />
              <div>
                <h3>Video 📹</h3>
                <p>FACE-TO-FACE CALL</p>
              </div>
            </button>
          </div>

          <div className="petCard">
            <h2>Oliver is ready</h2>
            <p>Your 3-year old Golden Retriever is linked to this session.</p>
            <img src={oliver} alt="Oliver" />
          </div>
        </div>

        <div className="vetRight">
          <div className="sessionCard">
            <h2><span>2</span> Session Details</h2>

            <div className="sessionGrid">
              <div>
                <h4>SELECT ISSUE</h4>
                <div className="issueGrid">
                  {[
                    ["Nutrition", Apple],
                    ["General Health", BriefcaseMedical],
                    ["Grooming", Scissors],
                    ["Behavior", Brain],
                  ].map(([name, Icon]) => (
                    <button
                      key={name}
                      className={issue === name ? "active" : ""}
                      onClick={() => setIssue(name)}
                    >
                      <Icon />
                      {name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4>CHOOSE TIME SLOT</h4>
                <div className="timeList">
                  {["Today, 2:30 PM", "Today, 4:00 PM", "Tomorrow, 10:00 AM"].map((t, i) => (
                    <button
                      key={t}
                      className={time === t ? "active" : ""}
                      onClick={() => setTime(t)}
                    >
                      {i === 2 ? <CalendarDays /> : <Clock />}
                      <span>{t}</span>
                      {i === 0 && <b>LATEST</b>}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="priceBar">
            <div>
              <h2>$24.00</h2>
              <p>For a 20-minute professional consultation</p>
            </div>
            <button onClick={() => setStarted(true)}>
              {started ? "Consultation Started" : "Start consultation"} <Rocket />
            </button>
          </div>
        </div>
      </section>

      <section className="wellnessPlan">
        <div className="planText">
          <h4><BadgeCheck /> Post-Session Advice</h4>
          <h2>Oliver's Personalized<br />Wellness Plan</h2>

          <ul>
            <li>Incorporate more wet food to increase hydration levels during warmer months.</li>
            <li>Daily 15-minute gentle grooming sessions to reduce undercoat buildup.</li>
          </ul>

          <button onClick={downloadReport}>
            <Download />
            Download Full Medical Report
          </button>
        </div>

        <div className="suggestBox">
          <h4>SUGGESTED PRODUCTS</h4>

          <div className="suggestGrid">
            <div>
              <img src={kibble} alt="Premium Kibble" />
              <h3>Premium Kibble</h3>
              <b>$42.00</b>
            </div>

            <div>
              <img src={brush} alt="Brush" />
              <h3>Soft-Touch Brush</h3>
              <b>$18.50</b>
            </div>
          </div>
        </div>
      </section>

      <section className="experts">
        <div className="expertTop">
          <div>
            <h2>Our Resident Experts</h2>
            <p>Top-rated veterinarians currently online and available.</p>
          </div>
          <button>See All Experts</button>
        </div>

        <div className="expertGrid">
          {[
            ["Dr. Sarah Jenkins", "INTERNAL MEDICINE", "4.9", "240+ reviews", sarah],
            ["Dr. Marcus Thorne", "AVIAN SPECIALIST", "5.0", "180+ reviews", marcus],
            ["Dr. Elena Rodriguez", "SENIOR WELLNESS", "4.8", "310+ reviews", elena],
          ].map(([name, role, rate, review, img]) => (
            <div className="expertCard" key={name}>
              <div className="avatar">
                <img src={img} alt={name} />
                <span></span>
              </div>
              <h3>{name}</h3>
              <h4>{role}</h4>
              <p><Star fill="#9b8500" /> {rate} <small>({review})</small></p>
            </div>
          ))}

          <div className="teamCard">
            <h2>•••</h2>
            <h3>And 15 others</h3>
            <p>Available right now for immediate chat.</p>
            <button>Meet Team</button>
          </div>
        </div>
      </section>

      <footer className="vetFooter">
        <div>
          <h2>Pawly</h2>
          <p>Your all-in-one digital sanctuary for pet care, health tracking, and curated essentials.</p>
          <div className="socials"><Globe /><Mail /></div>
        </div>

        <div>
          <h3>Expertise</h3>
          <p>Puppy Care</p>
          <p>Senior Wellness</p>
          <p>Adopt Don't Shop</p>
        </div>

        <div>
          <h3>Our Brand</h3>
          <p>Sustainability</p>
          <p>Shipping</p>
          <p>Privacy</p>
        </div>

        <div className="newsletterBox">
          <h3>Join the Sanctuary</h3>
          <p>Get tips from vets delivered to your inbox weekly.</p>
          <input placeholder="email address" />
          <button>Subscribe</button>
        </div>
      </footer>
    </main>
  );
}