import React, { useEffect, useRef } from "react";
import Hls from "hls.js";

const HlsPlayer = ({ url, autoPlay = false, controls = true }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current) return;

    // Extract token from the original URL
    const urlObj = new URL(url);
    const token = urlObj.searchParams.get("token");

    if (Hls.isSupported()) {
      const hls = new Hls({
        xhrSetup: (xhr, requestUrl) => {
          if (
            token &&
            (requestUrl.endsWith(".m3u8") || requestUrl.endsWith(".ts"))
          ) {
            // Append the token if not already present
            if (!requestUrl.includes("token=")) {
              const separator = requestUrl.includes("?") ? "&" : "?";
              xhr.open("GET", requestUrl + separator + "token=" + token, true);
            }
          }
        },
      });

      hls.loadSource(url);
      hls.attachMedia(videoRef.current);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (autoPlay) {
          videoRef.current.play().catch((e) => {
            console.warn("Autoplay blocked:", e);
          });
        }
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        console.error("HLS error:", data);
      });

      return () => hls.destroy();
    } else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari fallback
      videoRef.current.src = url;
    }
  }, [url, autoPlay]);

  return (
    <video
      ref={videoRef}
      controls={controls}
      autoPlay={autoPlay}
      style={{ width: "100%", maxWidth: "800px", borderRadius: "12px" }}
    >
      Your browser does not support video playback.
    </video>
  );
};

export default HlsPlayer;
