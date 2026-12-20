# Third-party components and model terms

- **Auto-AVSR source code**: the upstream repository identifies its code as Apache-2.0. VISIONLIP does not bundle the upstream Python training/inference repository.
- **Auto-AVSR visual checkpoint**: the INT8 ONNX artifact is published at `eschmechel/auto-avsr-lrs3-vsr-int8-onnx`. Its model card identifies the weights as research/non-commercial and notes inherited restrictions from the LRS3/BBC/TED training material. These checkpoint terms are separate from the source-code licence. This prototype is for personal, non-commercial educational/research use only. Do not use commercially. Confirm upstream redistribution terms before mirroring the weights.
- **ONNX Runtime Web**: MIT-licensed runtime, installed from npm and copied into the static site's public assets during installation.
- **MediaPipe Tasks Vision**: browser face-landmark runtime installed from npm. The face-landmarker task file is fetched from Google's public model hosting. Review the upstream terms before redistribution.
- **Next.js and React**: MIT-licensed framework/runtime dependencies installed from npm.

The upstream model and face-tracker providers receive static-file requests only. VISIONLIP does not send uploaded videos or generated transcripts to those providers.
