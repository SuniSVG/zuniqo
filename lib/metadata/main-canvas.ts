'use client';

import { computePixelForensicsFromImageData } from './ai-detector';
import type { DetectedFormat, PixelForensicMetrics } from './types';

/**
 * Main-thread HTMLCanvasElement fallback when a Web Worker's OffscreenCanvas
 * cannot decode an exotic format like HEIC/AVIF/GIF.
 * Also extracts PixelForensicMetrics in the same pass.
 */
export async function stripImageViaMainCanvas(
  file: Blob,
  format: DetectedFormat
): Promise<{
  blob: Blob;
  targetMime: 'image/jpeg' | 'image/png' | 'image/webp';
  pixelMetrics?: PixelForensicMetrics;
}> {
  const targetMime: 'image/jpeg' | 'image/png' | 'image/webp' =
    format === 'jpeg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png';

  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () =>
        reject(new Error('Trình duyệt không giải mã được định dạng ảnh này để vẽ lại qua Canvas.'));
      el.src = url;
    });

    const origW = img.naturalWidth || img.width;
    const origH = img.naturalHeight || img.height;

    const canvas = document.createElement('canvas');
    canvas.width = origW;
    canvas.height = origH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Không khởi tạo được Canvas 2D context.');
    ctx.drawImage(img, 0, 0);

    // Sample up to 512px for pixel forensics
    let pixelMetrics: PixelForensicMetrics | undefined;
    try {
      const scale = Math.min(1, 512 / Math.max(origW, origH));
      const sw = Math.max(16, Math.round(origW * scale));
      const sh = Math.max(16, Math.round(origH * scale));
      const sampleCanvas = document.createElement('canvas');
      sampleCanvas.width = sw;
      sampleCanvas.height = sh;
      const sctx = sampleCanvas.getContext('2d');
      if (sctx) {
        sctx.drawImage(img, 0, 0, sw, sh);
        const imgData = sctx.getImageData(0, 0, sw, sh);
        pixelMetrics = computePixelForensicsFromImageData(imgData.data, sw, sh, origW, origH);
      }
    } catch {
      // ignore forensic sampling failure
    }

    const quality = targetMime === 'image/jpeg' || targetMime === 'image/webp' ? 0.94 : undefined;
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Không xuất được Blob từ Canvas.'))),
        targetMime,
        quality
      );
    });

    return { blob, targetMime, pixelMetrics };
  } finally {
    URL.revokeObjectURL(url);
  }
}

<<<<<<< HEAD
type VideoAudioProbe = HTMLVideoElement & {
  mozHasAudio?: boolean;
  webkitAudioDecodedByteCount?: number;
  audioTracks?: { length: number };
};

function seekVideoTo(video: HTMLVideoElement, targetTime: number): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (!settled) {
        settled = true;
        resolve();
      }
    };
    const timer = setTimeout(done, 1500);
    video.onseeked = () => {
      clearTimeout(timer);
      done();
    };
    try {
      video.currentTime = Math.max(0, targetTime);
    } catch {
      clearTimeout(timer);
      done();
    }
  });
}

function meanFrameDiff(prev: Uint8ClampedArray, curr: Uint8ClampedArray): number {
  const n = Math.min(prev.length, curr.length);
  if (n < 4) return 0;
  let diffSum = 0;
  let pixels = 0;
  for (let i = 0; i < n; i += 16) {
    const l1 = 0.299 * prev[i] + 0.587 * prev[i + 1] + 0.114 * prev[i + 2];
    const l2 = 0.299 * curr[i] + 0.587 * curr[i + 1] + 0.114 * curr[i + 2];
    diffSum += Math.abs(l2 - l1);
    pixels++;
  }
  return pixels > 0 ? diffSum / pixels : 0;
}

/**
 * Samples up to 3 keyframes across a video Blob on the main thread to measure
 * pixel forensics, 8x8 blockiness, temporal delta, and audio stream presence.
=======
/**
 * Extracts a keyframe from a video Blob on the main thread to measure pixel geometry & forensics.
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
 */
export async function analyzeVideoFrameOnMainThread(
  videoBlob: Blob
): Promise<PixelForensicMetrics | undefined> {
  const url = URL.createObjectURL(videoBlob);
  try {
<<<<<<< HEAD
    const video = document.createElement('video') as VideoAudioProbe;
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';

    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('timeout')), 3500);
=======
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('timeout')), 3000);
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
      video.onloadeddata = () => {
        clearTimeout(timer);
        resolve();
      };
      video.onerror = () => {
        clearTimeout(timer);
        reject(new Error('video decode error'));
      };
      video.src = url;
    });

    const origW = video.videoWidth;
    const origH = video.videoHeight;
    if (origW <= 0 || origH <= 0) return undefined;

    const scale = Math.min(1, 512 / Math.max(origW, origH));
    const sw = Math.max(16, Math.round(origW * scale));
    const sh = Math.max(16, Math.round(origH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = sw;
    canvas.height = sh;
<<<<<<< HEAD
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return undefined;

    const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    const sampleTimes =
      duration >= 0.8 ? [duration * 0.12, duration * 0.5, duration * 0.85] : [0];

    const frameMetrics: PixelForensicMetrics[] = [];
    let prevPixels: Uint8ClampedArray | null = null;
    const temporalDeltas: number[] = [];

    for (let idx = 0; idx < sampleTimes.length; idx++) {
      if (idx > 0 || sampleTimes[idx] > 0.05) {
        await seekVideoTo(video, sampleTimes[idx]);
      }
      ctx.drawImage(video, 0, 0, sw, sh);
      const imgData = ctx.getImageData(0, 0, sw, sh);
      frameMetrics.push(
        computePixelForensicsFromImageData(imgData.data, sw, sh, origW, origH)
      );
      if (prevPixels) {
        temporalDeltas.push(meanFrameDiff(prevPixels, imgData.data));
      }
      prevPixels = new Uint8ClampedArray(imgData.data);
    }

    const avg = (sel: (m: PixelForensicMetrics) => number) =>
      frameMetrics.reduce((acc, m) => acc + sel(m), 0) / frameMetrics.length;

    const temporalDeltaMean =
      temporalDeltas.length > 0
        ? temporalDeltas.reduce((a, b) => a + b, 0) / temporalDeltas.length
        : 0;

    const hasAudioTrack = Boolean(
      video.mozHasAudio ||
        (typeof video.webkitAudioDecodedByteCount === 'number' &&
          video.webkitAudioDecodedByteCount > 0) ||
        (video.audioTracks && video.audioTracks.length > 0)
    );

    const first = frameMetrics[0];
    return {
      ...first,
      smoothNoiseStd: Number(avg((m) => m.smoothNoiseStd).toFixed(2)),
      edgeEnergyMean: Number(avg((m) => m.edgeEnergyMean).toFixed(2)),
      highSaturationRatio: Number(avg((m) => m.highSaturationRatio).toFixed(3)),
      rgResidualCorrelation: Number(avg((m) => m.rgResidualCorrelation).toFixed(3)),
      dynamicRangeClippedRatio: Number(avg((m) => m.dynamicRangeClippedRatio).toFixed(3)),
      blockinessRatio: Number(avg((m) => m.blockinessRatio ?? 1).toFixed(3)),
      sampledFrameCount: frameMetrics.length,
      temporalDeltaMean: Number(temporalDeltaMean.toFixed(2)),
      hasAudioTrack,
      durationSec: Number(duration.toFixed(2)),
    };
=======
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    ctx.drawImage(video, 0, 0, sw, sh);
    const imgData = ctx.getImageData(0, 0, sw, sh);
    return computePixelForensicsFromImageData(imgData.data, sw, sh, origW, origH);
>>>>>>> 2874c2c94a33ff211491c669902a0a256cb8cdb4
  } catch {
    return undefined;
  } finally {
    URL.revokeObjectURL(url);
  }
}
