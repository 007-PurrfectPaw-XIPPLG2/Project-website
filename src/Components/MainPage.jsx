import logo from "../assets/logo.svg";
import React from "react";
import "./MainPage.css";

function MainPage() {
return (
    <div>
      {/* Navbar */}
    <nav className="navbar">
    <div className="logo">
    <img src={logo} alt="logo" />
    </div>

        <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/">About</a></li>
        <li><a href="/">Service</a></li>
        <li><a href="/">Study Case</a></li>
        <li><a href="/">Article</a></li>
        <li><a href="/">Contact</a></li>
        </ul>

        <div className="auth-buttons">
        <button className="signin">Sign In</button>
        <button className="register">Register</button>
        </div>
    </nav>

      {/* Main Content */}
    <section className="main-content">
        <div className="image-container">
        <img
            src="https://via.placeholder.com/600x400"
            alt="Article"
        />
        </div>

        <div className="text-container">
        <h1>Heading</h1>
        <h3>Subheading</h3>

        <p>
            Body text for your whole article or post. We'll put in some
            lorem ipsum to show how a filled-out page might look.
        </p>

        <p>
            Excepteur efficient emerging, minim veniam anim aute carefully
            curated Ginza conversation exquisite perfect nostrud nisi
            intricate content. Qui international first-class nulla ut.
            Punctual adipisicing, essential lovely queen tempor eiusmod
            jure. Exclusive izakaya charming Scandinavian impeccable aute
            quality of life soft power pariatur Melbourne occaecat
            discerning.
        </p>
        </div>
    </section>
    </div>
);
}

export default MainPage;