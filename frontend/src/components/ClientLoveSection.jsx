import React from "react";
import "../App.css";
import ClientLove from "../assets/clients01-free-img.jpg";
import logoo from "../assets/logoo.png";
import logo1 from "../assets/logo-1.png";
import logo2 from "../assets/logo-2.png";
import logo3 from "../assets/logo-3.png";
import logo4 from "../assets/logo-4.png";
import logo5 from "../assets/logo-5.png";
const ClientLoveSection = () => {
    return (
        <>
            <section className="client-love">
                <div className="content-wrap">
                    <div className="label-wrap">
                        <h4 className="sub-title">Client Love</h4>
                        <div className="label-underline"></div>
                    </div>
                    <h2 className="main-title">Style That Speaks For Itself</h2>
                    <p className="testimonial-text">
                        “K.A.R.A. completely transformed the way I see fashion. Her guidance
                        helped me discover my personal style — now I feel confident and
                        put-together every single day.”
                    </p>
                    <div className="client-info">
                        <img src={ClientLove} alt="profile" className="client-img" />
                        <div>
                            <p className="client-name">Melissa R.</p>
                            <p className="client-role">Creative Director</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="logo-section">
                <marquee behavior="scroll" direction="left" scrollamount="10">
                    <img src={logoo} alt="logo" />
                    <img src={logo1} alt="logo" />
                    <img src={logo2} alt="logo" />
                    <img src={logo3} alt="logo" />
                    <img src={logo4} alt="logo" />
                    <img src={logo5} alt="logo" />
                    <img src={logoo} alt="logo" />
                    <img src={logo1} alt="logo" />
                    <img src={logo2} alt="logo" />
                    <img src={logo3} alt="logo" />
                    <img src={logo4} alt="logo" />
                    <img src={logo5} alt="logo" />
                </marquee>
            </section>
        </>
    );
};
export default ClientLoveSection;
