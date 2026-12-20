
"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [videoURL, setVideoURL] = useState("");
  const [fileName, setFileName] = useState("");
  const [consent, setConsent] = useState(false);
  const [notice, setNotice] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    return () => {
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
          Select a video to preview it locally.
        </p>
      </section>

      <section className="workspace">
        <div className="panel">
          <h2>01 / Select video</h2>
          <p>Choose an MP4, WebM or MOV video from your device.</p>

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

          <div className="consent">
            <input
              id="consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <label htmlFor="consent">
              I confirm that I have permission to use this video and that
              the people shown have consented to this research use.
            </label>
          </div>

          <button
            className="analyze"
            disabled={!videoURL || !consent}
            onClick={() => setNotice(
              "Video preview is available. Speech recognition is not yet connected."
            )}
          >
            Preview status
          </button>

          {notice && <p className="notice">{notice}</p>}
        </div>

        <div className="panel preview-panel">
          <h2>02 / Video preview</h2>
          <div className="preview">
            {videoURL ? (
              <video ref={videoRef} src={videoURL} controls />
            ) : (
              <div className="placeholder">
                <span>VIDEO PREVIEW</span>
                <p>Your selected video will appear here.</p>
              </div>
            )}
          </div>
          <p className="privacy">
            Your selected video is previewed locally in your browser.
            This prototype does not upload or transcribe it.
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
