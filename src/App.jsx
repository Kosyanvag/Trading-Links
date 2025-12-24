import { useState, useMemo } from "react";
import data from "./data/data.json";
import "./App.css";

function App() {
  const [country, setCountry] = useState("");
  const [leagueId, setLeagueId] = useState("");

  const countries = useMemo(() => {
    return [...new Set(data.map((item) => item.country))];
  }, []);

  const leaguesByCountry = useMemo(() => {
    return data.filter((item) => item.country === country);
  }, [country]);

  const selectedLeague = useMemo(() => {
    return leaguesByCountry.find((item) => item.id === Number(leagueId));
  }, [leagueId, leaguesByCountry]);

  return (
    <>
      <h1>Soccer championships official websites</h1>
      <select
        value={country}
        onChange={(e) => {
          setCountry(e.target.value);
          setLeagueId("");
        }}
      >
        <option value="">Select country</option>
        {countries.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      {country && (
        <select value={leagueId} onChange={(e) => setLeagueId(e.target.value)}>
          <option value="">Select league</option>
          {leaguesByCountry.map((l) => (
            <option key={l.id} value={l.id}>
              {l.league}
            </option>
          ))}
        </select>
      )}

      {selectedLeague && (
        <div style={{ marginTop: "20px" }}>
          <a
            href={selectedLeague.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open {selectedLeague.league}
          </a>
        </div>
      )}
    </>
  );
}

export default App;
