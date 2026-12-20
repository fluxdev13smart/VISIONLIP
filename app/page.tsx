
"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [videoURL, setVideoURL] = useState("");
  const [fileName, setFileName] = useState("");
  const [consent, setConsent] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [notice, setNotice] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const cameraRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach(track => track.stop());
      if (videoURL) URL.revokeObjectURL(videoURL);
    };
  }, [videoURL]);

  function handleFile(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setNotice("Please select a video file.");
      return;
    }

    if (file.size > 100 * 1024 * 1024) {
      setNotice("Please choose a video smaller than 100 MB.");
      return;
    }

    if (videoURL) URL.revokeObjectURL(videoURL);

    setVideoURL(URL.createObjectURL(file));
    setFileName(file.name);
    setNotice("");
  }

  async function startCamera() {
    if (!consent) {
      setNotice("Please confirm consent before starting the camera.");
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setNotice("Camera access is unavailable. Use HTTPS and a supported browser.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      streamRef.current = stream;

      if (cameraRef.current) {
        cameraRef.current.srcObject = stream;
        await cameraRef.current.play();
      }

      setCameraActive(true);
      setNotice("Camera is active. Live preview only.");
    } catch {
      setNotice("Camera access was denied or unavailable. Check browser permissions.");
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;

    if (cameraRef.current) {
      cameraRef.current.srcObject = null;
    }

    setCameraActive(false);
    setNotice("Camera stopped.");
  }

  return (
    <main className="page">
      <nav className="navbar">
        <a className="logo" href="./">VISION<span>LIP</span></a>
        <span className="status">RESEARCH PROTOTYPE</span>
      </nav>

      <section className="hero">
        <p className="eyebrow">VISUAL SPEECH RESEARCH</p>
        <h1>Understand speech.<br /><span>Beyond sound.</span></h1>
        <p className="intro">
          VISIONLIP is a consent-first visual speech research interface.
          Use a live camera preview or select an existing video.
        </p>
      </section>

      <section className="workspace">
        <div className="panel">
          <h2>01 / Live camera</h2>
          <p>Start your camera to view a live preview.</p>

          <div className="preview">
            <video
              ref={cameraRef}
              autoPlay
              muted
              playsInline
              className="camera-video"
            />
            {!cameraActive && (
              <div className="placeholder">
                <span>CAMERA PREVIEW</span>
                <p>Your camera preview will appear here.</p>
              </div>
            )}
          </div>

          <div className="consent">
            <input
              id="consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (!e.target.checked && streamRef.current) {
                  stopCamera();
                }
              }}
            />
            <label htmlFor="consent">
              I confirm that I have permission to use this camera and
              that anyone being recorded has consented.
            </label>
          </div>

          {!cameraActive ? (
            <button
              className="analyze"
              disabled={!consent}
              onClick={startCamera}
            >
              Start Camera
            </button>
          ) : (
            <button className="stop-button" onClick={stopCamera}>
              Stop Camera
            </button>
          )}

          {notice && <p className="notice">{notice}</p>}
          <p className="privacy">
            Camera video is displayed locally. It is not recorded,
            uploaded or transmitted by this prototype.
          </p>
        </div>

        <div className="panel">
          <h2>02 / Upload video</h2>
          <p>Alternatively, select an MP4, WebM or MOV video.</p>

          <label className="upload">
            <span className="upload-icon">+</span>
            <strong>Select video</strong>
            <span>Maximum file size: 100 MB</span>
            <input
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </label>

          {fileName && <p className="filename">{fileName}</p>}

          <div className="preview">
            {videoURL ? (
              <video
                ref={videoRef}
                src={videoURL}
                controls
                className="camera-video"
              />
            ) : (
              <div className="placeholder">
                <span>VIDEO PREVIEW</span>
                <p>Your selected video will appear here.</p>
              </div>
            )}
          </div>

          <p className="privacy">
            Selected videos are previewed locally in your browser.
          </p>
        </div>
      </section>

      <footer>
        <span>VISIONLIP AI</span>
        <span>CONSENT FIRST · RESEARCH PROTOTYPE</span>
      </footer>
    </main>
  );
}
