# VISIONLIP AI

VISIONLIP is a consent-first, browser-based visual speech recognition research prototype. The website is statically hosted. Video decoding, face landmark tracking, mouth alignment, ONNX inference, and transcript export run in the visitor's browser.

**The project does not use audio for recognition.** The video element is muted, the audio stream is never read, and only grayscale mouth-frame tensors are passed to the visual model. Uploaded files are not sent to a VISIONLIP server because no VISIONLIP processing backend is deployed.

## Current implementation

- [x] Existing Next.js dashboard retained and adapted for browser-only inference
- [x] Local MP4/WebM video selection
- [x] Explicit consent assertion
- [x] MediaPipe face landmarks and single-speaker check
- [x] 25 fps frame sampling, anchor interpolation, temporal smoothing, and 88x88 grayscale mouth crops
- [x] Auto-AVSR visual-only INT8 ONNX inference using ONNX Runtime Web (WASM)
- [x] CTC greedy decoding with raw model output
- [x] TXT and JSON transcript export
- [x] Model checksum verification
- [x] Static export for Vercel
- [x] Unit tests for CTC decoding and vocabulary normalization
- [ ] End-to-end browser evaluation against a fixed, rights-cleared test set
- [ ] Independent WER/CER evaluation of this exact browser preprocessing pipeline
- [ ] Calibrated confidence scores and timestamp alignment
- [ ] Arabic and multilingual recognition

The original FastAPI backend scaffold remains in `backend/` for reference, but it is not used by the website and must not be deployed for this zero-budget browser-only architecture. It remains fail-closed and does not generate transcripts.

## Model and limitations

The current English visual model is the INT8 ONNX export of Auto-AVSR `LRS3_V_WER19.1`:

- Model: `eschmechel/auto-avsr-lrs3-vsr-int8-onnx`
- Format: ONNX, dynamic INT8 quantization
- Download size: approximately 203.4 MB
- Input: grayscale mouth frames, `[1, 1, T, 88, 88]`, sampled at 25 fps
- Maximum: 500 frames, approximately 20 seconds
- Output: SentencePiece CTC tokens, decoded with greedy CTC
- Language: English only
- Browser runtime: ONNX Runtime Web using WASM

The model card reports 25.4% WER on 20 raw face videos using its described crop pipeline. This is a small evaluation and not an independent result for VISIONLIP. The website does not claim that benchmark score as its own. Its preprocessing follows the published alignment recipe, but the exact pipeline must still be evaluated against a fixed test set before making accuracy claims.

The checkpoint inherits LRS3/BBC/TED research and non-commercial restrictions. The model is suitable only for non-commercial research/educational use under those stated terms. Do not use it in a commercial product. The Vercel Hobby plan is also for personal, non-commercial use. Obtain different model and hosting permissions before any commercial use.

## Zero-budget architecture

- GitHub: source code and version control.
- Vercel Hobby: static website hosting only. No Vercel Functions or server-side inference.
- Hugging Face serves the public ONNX model and vocabulary as static downloads. Google serves the public MediaPipe face-tracker model. These providers do not receive the uploaded video or run inference. No external inference endpoint or backend is used.
- ONNX Runtime Web: open-source browser runtime. Its WASM binaries are copied into `frontend/public/ort/` during `npm install`.
- No paid APIs, hosted databases, paid GPU, paid inference, or external backend.

The first use downloads approximately 203 MB from the public model repository, plus the face tracker. Browser cache may retain these assets, but caching is controlled by the browser and is not guaranteed. Vercel Hobby limits an individual static file to 100 MB, so the larger model is not copied into the Vercel deployment. This is the only external static model-file dependency; it is not an inference backend. If your rule prohibits even public static model-file hosts, this candidate cannot be deployed under the current Vercel file limit without separate permission to redistribute the weights in smaller static parts.

## Requirements

Recommended:

- Recent desktop Chrome or Edge
- 64-bit operating system
- 8 GB RAM or more
- A modern CPU; a GPU is not required for the tested WASM path
- A short MP4 (H.264) or WebM clip
- One clearly visible, front-facing speaker, good lighting, and steady footage at 25 fps or higher

Current limits:

- English only
- One visible speaker
- Up to 20 seconds per clip
- No strong profile views or persistent mouth occlusion
- Browser support depends on video codec and available memory
- The first model download is approximately 203 MB, in addition to the face tracker and runtime assets
- The app uses raw greedy CTC output. It does not produce calibrated confidence, verified words, or guaranteed timestamps

Lip reading is inherently ambiguous. Similar-looking mouth movements can correspond to different sounds. The output must be treated as a prediction, not a verified transcript.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
cd frontend
npm install
npm test
npm run dev
```

Open `http://localhost:3000`. The browser fetches the model and face tracker when recognition is started. The local development server serves the application; it does not receive the video.

Create the static deployment build:

```bash
npm run build
```

The static site is written to `frontend/out/`.

## Deploy to Vercel Hobby

1. Push this repository to GitHub.
2. Import the repository into Vercel using the free Hobby plan. Do not start a trial or add a paid resource.
3. The root-level `vercel.json` runs the frontend install and static build, then publishes `frontend/out`.
4. Keep the project personal and non-commercial under the Hobby plan terms.

No environment variables, API keys, billing details, backend URL, or cloud GPU are required. The site uses Vercel for static hosting and the public model repository only for the model file. No user video is uploaded. If the signup flow asks for payment details or a trial, stop rather than entering them.

## Evaluation still required

Before describing this as accurate or production-ready, test a fixed set of consented videos with ground-truth transcripts and speaker-disjoint evaluation. Report WER and CER, include failed detections, and document camera angle, frame rate, resolution, lighting, and speaker conditions. Do not tune on the test set. The benchmark reported by the upstream model card is not a substitute for this test. The `backend/evaluation/` folder contains a WER/CER evaluator and unit tests; no restricted speech dataset is included.

## Privacy and consent

Only analyse footage with permission from the person speaking. The browser does not send the video or transcript to a VISIONLIP server or to the model/face-tracker providers. It does request public static files from Hugging Face and Google, which receive ordinary network request metadata. No camera or microphone permission is requested. The local video element is muted and the model receives only visual mouth frames.
