
export default function About() {
  return (
    <main className="content-page">
      <section className="content-card">
        <p className="eyebrow">ABOUT THE PROJECT</p>
        <h1>About WeatherNow</h1>

        <p>
          WeatherNow is a responsive weather application developed
          using React. It allows users to check current weather
          information for different cities around the world.
        </p>

        <h2>Technologies Used</h2>

        <div className="technology-list">
          <div>
            <h3>React</h3>
            <p>Used to build reusable user interface components.</p>
          </div>

          <div>
            <h3>React Router</h3>
            <p>Used for navigation between different pages.</p>
          </div>

          <div>
            <h3>Open-Meteo API</h3>
            <p>Used to retrieve live weather information.</p>
          </div>

          <div>
            <h3>Local Storage</h3>
            <p>Used to remember the user's temperature preference.</p>
          </div>

          <div>
            <h3>CSS3</h3>
            <p>Used to create responsive layouts and visual styling.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
