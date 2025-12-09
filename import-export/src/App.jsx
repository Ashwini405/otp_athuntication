import React, { useEffect, useState } from "react";
import imageImport from "./assets/image_import.jpg";
import videoImport from "./assets/video_import.mp4";
import audioImport from "./assets/audio_import.mp3";
import jsonData from "./dataimport.json";

function App() {
  const [publicData, setPublicData] = useState({});

  // Fetch JSON from public folder
  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setPublicData(data));
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>🎬 Media Files in React</h1>

      <h2>1️⃣ Images</h2>
      <p>Imported Image:</p>
      <img src={imageImport} alt="imported" width="300" />
      <p>Public Folder Image:</p>
      <img src="/image-public.jpg" alt="public" width="300" />

      <hr />

      <h2>2️⃣ Videos</h2>
      <p>Imported Video:</p>
      <video width="400" controls>
        <source src={videoImport} type="video/mp4" />
      </video>
      <p>Public Folder Video:</p>
      <video width="400" controls>
        <source src="/video-public.mp4" type="video/mp4" />
      </video>

      <hr />

      <h2>3️⃣ Audio</h2>
      <p>Imported Audio:</p>
      <audio controls>
        <source src={audioImport} type="audio/mpeg" />
      </audio>
      <p>Public Folder Audio:</p>
      <audio controls>
        <source src="/audio-public.mp3" type="audio/mpeg" />
      </audio>

      <hr />

      <h2>4️⃣ JSON Data</h2>
      <p>
        <strong>Imported JSON:</strong> {jsonData.title} -{" "}
        {jsonData.description}
      </p>
      <p>
        <strong>Fetched from Public:</strong> {publicData.title} -{" "}
        {publicData.description}
      </p>
    </div>
  );
}

export default App;
