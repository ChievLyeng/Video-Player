import React, { useState } from "react";
import HlsPlayer from "./components/HlsPlayer";
import ShakaPlayer from "./components/DashPlayer";

const App = () => {
  const [hlsUrl, setHlsUrl] = useState("");
  const [dashUrl, setDashUrl] = useState("");
  const [token, setToken] = useState("");

  const [playHls, setPlayHls] = useState(false);
  const [playDash, setPlayDash] = useState(false);

  const buildUrlWithToken = (url) =>
    url && token ? `${url}?token=${token}` : "";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
        alignItems: "center",
        padding: "2rem",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div>
          <label>HLS URL:</label>
          <input
            type="text"
            placeholder="Enter HLS URL"
            value={hlsUrl}
            onChange={(e) => setHlsUrl(e.target.value)}
            style={{ width: "500px", marginLeft: "1rem" }}
          />
          <button
            onClick={() => setPlayHls(true)}
            disabled={!hlsUrl || !token}
            style={{ marginLeft: "1rem" }}
          >
            Play HLS
          </button>
        </div>

        <div>
          <label>DASH URL:</label>
          <input
            type="text"
            placeholder="Enter DASH URL"
            value={dashUrl}
            onChange={(e) => setDashUrl(e.target.value)}
            style={{ width: "500px", marginLeft: "1rem" }}
          />
          <button
            onClick={() => setPlayDash(true)}
            disabled={!dashUrl || !token}
            style={{ marginLeft: "1rem" }}
          >
            Play DASH
          </button>
        </div>

        <div>
          <label>Token:</label>
          <input
            type="text"
            placeholder="Enter Token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            style={{ width: "500px", marginLeft: "1rem" }}
          />
        </div>
      </div>

      {playHls && (
        <>
          <h2>HLS Stream</h2>
          <HlsPlayer url={buildUrlWithToken(hlsUrl)} />
        </>
      )}

      {playDash && (
        <>
          <h2>DASH Stream</h2>
          <ShakaPlayer url={buildUrlWithToken(dashUrl)} />
        </>
      )}
    </div>
  );
};

export default App;
