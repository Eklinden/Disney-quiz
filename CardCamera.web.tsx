import React, { useEffect, useRef } from "react";
import jsQR from "jsqr";

export default function CardCamera({
  read,
  fail,
}: {
  read: (data: string) => void;
  fail: (message: string) => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const onCode = useRef(read);
  onCode.current = read;
  useEffect(() => {
    const player = video.current!;
    if (!navigator.mediaDevices?.getUserMedia) {
      fail("Öppna sidan via HTTPS eller localhost för att använda kameran.");
      return;
    }
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    canvas.width = canvas.height = 600;
    let closed = false;
    let stream: MediaStream | undefined;
    let timer: number | undefined;
    function release() {
      stream?.getTracks().forEach((track) => track.stop());
      player.srcObject = null;
    }
    function scan() {
      const { videoWidth: w, videoHeight: h } = player;
      const side = Math.min(w, h);
      if (!side || player.readyState < 2) return;
      ctx.drawImage(
        player,
        (w - side) / 2,
        (h - side) / 2,
        side,
        side,
        0,
        0,
        600,
        600,
      );
      const code = jsQR(ctx.getImageData(0, 0, 600, 600).data, 600, 600);
      if (code) onCode.current(code.data);
    }
    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (closed) return release();
        player.srcObject = stream;
        await player.play();
        if (!closed) timer = window.setInterval(scan, 200);
      } catch {
        release();
        if (!closed)
          fail(
            "Kameran kunde inte starta. Tillåt kamera i webbläsaren och öppna skannern igen.",
          );
      }
    }
    void start();
    return () => {
      closed = true;
      window.clearInterval(timer);
      release();
    };
  }, [fail]);
  return (
    <video
      ref={video}
      muted
      playsInline
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  );
}
