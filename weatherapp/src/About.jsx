
export default function About() {
  return (
    <main className="page-content">
      <section className="about-page">
        <p className="eyebrow">About Weatherly</p>

        <h1>Your forecast, made simple.</h1>

        <p>
          Weatherly is a responsive weather application developed
          using React, JavaScript, and CSS. Its main purpose is to
          provide users with real-time weather information for
          different cities around the world.

          Users can easily select a city from the dropdown menu
          and check important weather details such as temperature,
          humidity, and weather conditions. The application uses
          the OpenWeatherMap API to fetch live weather data and
          Axios to handle API requests.

          React Router is used to navigate between different
          pages, including Home, About, and Contact, without
          refreshing the browser. I have also implemented Local
          Storage to save user preferences, such as the selected
          city and temperature unit.

          Through this project, I learned about React components,
          API integration, page navigation, state management,
          and responsive web design.
        </p>
      </section>
    </main>
  );
}
