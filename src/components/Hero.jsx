import profile from "../assets/profile.jpg"

function Hero() {
    return (
        <section className="hero">

            <div className="hero-left">
                <img src={profile} alt="profile" />
            </div>

            <div className="hero-right">

                <h1>My Portfolio</h1>

                <p>
                    Hi, I'm Aditi. I build modern web applications
                    using React and JavaScript.
                </p>

                <div className="buttons">
                    <button className="primary">Explore Now</button>
                    <button className="secondary">Play Video</button>
                </div>

            </div>

        </section>
    )
}

export default Hero