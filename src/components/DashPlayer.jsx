import React, { useEffect, useRef } from "react";
import shaka from "shaka-player";

const DashPlayer = ({ url, autoPlay = false, controls = true }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current || !url) return;

    const player = new shaka.Player(videoRef.current);

    // Intercept requests to inject token from the manifest URL
    player.getNetworkingEngine().registerRequestFilter((type, request) => {
      // Only modify MPD or segment requests
      if (
        type === shaka.net.NetworkingEngine.RequestType.MANIFEST ||
        type === shaka.net.NetworkingEngine.RequestType.SEGMENT
      ) {
        const token = new URL(url).searchParams.get("token");
        if (token && !request.uris[0].includes("token=")) {
          const separator = request.uris[0].includes("?") ? "&" : "?";
          request.uris[0] += `${separator}token=${token}`;
        }
      }
    });

    player
      .load(url)
      .then(() => {
        if (autoPlay) player.play();
      })
      .catch((error) => {
        console.error("Error loading video:", error);
      });

    return () => {
      player.destroy();
    };
  }, [url, autoPlay]);

  return (
    <video
      ref={videoRef}
      controls={controls}
      style={{ width: "100%", maxWidth: "800px", borderRadius: "12px" }}
    />
  );
};

export default DashPlayer;
