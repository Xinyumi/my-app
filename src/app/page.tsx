"use client";

import { useState } from "react";

type GeneratedImage = {
  image: string;
};

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [size, setSize] = useState("1024x1024");
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setImage(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, size }),
      });
      const data = (await res.json()) as GeneratedImage & { error?: string };
      if (!res.ok) throw new Error(data?.error || `Request failed: ${res.status}`);
      setImage(data.image);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen p-6 sm:p-10">
      <main className="mx-auto max-w-3xl flex flex-col gap-6">
        <h1 className="text-2xl sm:text-3xl font-semibold">Text to Image</h1>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="text-sm">Prompt</span>
            <textarea
              className="w-full rounded-md border border-black/10 dark:border-white/15 bg-transparent p-3"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A watercolor painting of a fox in a forest..."
              required
            />
          </label>

          <label className="flex items-center gap-2 text-sm">
            <span>Size</span>
            <select
              className="rounded-md border border-black/10 dark:border-white/15 bg-transparent p-2"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            >
              <option value="256x256">256x256</option>
              <option value="512x512">512x512</option>
              <option value="1024x1024">1024x1024</option>
            </select>
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-foreground text-background px-4 py-2 text-sm font-medium disabled:opacity-50"
          >
            {isLoading ? "Generating..." : "Generate"}
          </button>
        </form>

        {error && (
          <div className="text-red-600 text-sm" role="alert">
            {error}
          </div>
        )}

        {image && (
          <div className="mt-4">
            <img src={image} alt="Generated" className="w-full rounded-md" />
            <a
              className="mt-2 inline-block text-sm underline"
              href={image}
              download="generated.png"
            >
              Download PNG
            </a>
          </div>
        )}
      </main>
    </div>
  );
}
