import "./App.css";
import MovieList from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {/* Render Movie Lists Here */}
        <MovieList />
      </section>
    </div>
  );
}

export default App;
