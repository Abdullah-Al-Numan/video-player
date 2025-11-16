"use client";
import VideoPlayer from "./components/VideoPlayer";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="flex max-h-screen w-full max-w-3xl items-center justify-center sm:items-start">
        <VideoPlayer />
      </main>
    </div>
  );
}
