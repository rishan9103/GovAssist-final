import { Link } from "react-router-dom"

function Hero(){
    return(
        <section class="hero" id="hero">
            <div class="hero-grid">
                <div>
                <div class="eyebrow">
                ✦ AI POWERED
                </div>
                <h1 class="headline">
                RAG-Based Government
                <br/>
                Service Assistant
                <br/>
                <span class="blue">
                with Multilingual Voice Support
                </span>
                </h1>
                <p class="sub">
                Your intelligent assistant for accessing government services, information and documents in your preferred language using natural voice conversations.
                </p>
                <div class="hero-ctas">
                <Link to="/assistant" class="btn-cta fill">
                <span aria-hidden="true" class="css-icon icon-microphone">
                </span>
                Talk to Assistant
                </Link>
                <button class="btn-cta outline">
                <span aria-hidden="true" class="css-icon icon-document">
                </span>
                Explore Services
                </button>
                </div>
                <div class="lang-row">
                <span class="globe">
                <span aria-hidden="true" class="css-icon icon-globe">
                </span>
                Supports:
                </span>
                <span class="lang-chip">
                English
                </span>
                <span class="lang-chip">
                हिंदी
                </span>
                <span class="lang-chip">
                മലയാളം
                </span>
                <span class="lang-chip">
                தமிழ்
                </span>
                <span class="lang-chip">
                తెలుగు
                </span>
                <span class="lang-chip">
                ಕನ್ನಡ
                </span>
                <span class="more">
                + More
                </span>
                </div>
                </div>
                <div class="panel">
                <span aria-hidden="true" class="css-cloud cloud-one">
                </span>
                <span aria-hidden="true" class="css-cloud cloud-two">
                </span>
                <div class="chat-col">
                <div class="bubble-row user-bubble-row">
                <div class="bubble user-bubble">
                    How can I apply for a ration card in Kerala?
                </div>
                <div class="avatar user">
                    <span aria-hidden="true" class="css-icon icon-user">
                    </span>
                </div>
                </div>
                <div class="bubble-row">
                <div class="avatar bot">
                    <span aria-hidden="true" class="css-icon icon-robot">
                    </span>
                </div>
                <div>
                    <div class="bubble bot-bubble">
                    You can apply for ration card through the e-District portal. Here are the steps&hellip;
                    </div>
                    <Link to="/assistant" class="view-details">
                    View Details
                    <span aria-hidden="true" class="css-icon icon-arrow">
                    </span>
                    </Link>
                </div>
                </div>
                </div>
                <div class="waveform-row">
                <div class="bars" id="barsLeft">
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                </div>
                <Link to="/assistant" class="mic-btn">
                <span aria-hidden="true" class="css-icon icon-microphone">
                </span>
                </Link>
                <div class="bars" id="barsRight">
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                </div>
                </div>
                <div aria-hidden="true" class="css-capitol">
                <div class="capitol-flag">
                </div>
                <div class="capitol-dome">
                </div>
                <div class="capitol-pediment">
                </div>
                <div class="capitol-building">
                <span class="capitol-column">
                </span>
                <span class="capitol-column">
                </span>
                <span class="capitol-column">
                </span>
                <span class="capitol-column">
                </span>
                <span class="capitol-column">
                </span>
                <span class="capitol-column">
                </span>
                <span class="capitol-column">
                </span>
                <span class="capitol-door">
                </span>
                </div>
                <div class="capitol-steps">
                <span>
                </span>
                <span>
                </span>
                <span>
                </span>
                </div>
                <div class="capitol-trees">
                <span class="capitol-tree">
                </span>
                <span class="capitol-tree">
                </span>
                </div>
                </div>
                </div>
            </div>
            </section>
    )
}

export default Hero