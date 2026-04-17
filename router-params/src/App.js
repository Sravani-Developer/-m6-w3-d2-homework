import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const mediaApps = [
  {
    id: "netflix",
    className: "nf",
    alt: "Netflix",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg",
  },
  {
    id: "hbo max",
    className: "hb",
    alt: "HBO Max",
    src: "https://upload.wikimedia.org/wikipedia/commons/8/81/HBO_Max_Logo_%28October_2019%29.svg",
  },
  {
    id: "hulu",
    className: "hu",
    alt: "Hulu",
    src: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Hulu_logo_%282018%29.svg",
  },
  {
    id: "prime video",
    className: "pr",
    alt: "Prime Video",
    src: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png",
  },
];

export default function App() {
  return (
    <Router>
      <div className="app">
        <h2>TV APPS</h2>

        <div className="app-list">
          {mediaApps.map((app) => (
            <Link key={app.id} to={`/${app.id}`}>
              <img className={app.className} src={app.src} alt={app.alt} />
            </Link>
          ))}
        </div>

        <Routes>
          <Route path="/" element={<div className="selection-placeholder" />} />
          <Route path="/:id" element={<Child />} />
        </Routes>
      </div>
    </Router>
  );
}

function Child() {
  const { id } = useParams();

  return (
    <div>
      <h3>
        You Selected:<span>{id}</span>
      </h3>
    </div>
  );
}
