"use client";

import { useEffect, useRef, useState } from "react";

type ResumeTemplateProps = {
  cvData: any;
  template: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

export default function ResumeTemplate({
  cvData,
  template,
}: ResumeTemplateProps) {
  const [previewHtml, setPreviewHtml] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Generate preview HTML
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/resume/preview`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            template,
            profile: cvData,
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to generate preview");
        }

        const data = await response.json();
        setPreviewHtml(data.html);
      } catch (error) {
        console.error("Preview error:", error);
        setError("Unable to load preview");
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [cvData, template]);

  // Scale only based on available WIDTH
  useEffect(() => {
    const calculateScale = () => {
      if (!containerRef.current) return;

      const availableWidth =
        containerRef.current.clientWidth - 32;

      const newScale = Math.min(
        availableWidth / A4_WIDTH,
        1
      );

      setScale(newScale);
    };

    calculateScale();

    const observer = new ResizeObserver(calculateScale);

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener("resize", calculateScale);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", calculateScale);
    };
  }, []);

  const scaledWidth = A4_WIDTH * scale;
  const scaledHeight = A4_HEIGHT * scale;

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Live Preview
          </h2>

          <p className="text-xs capitalize text-gray-500">
            {template} template
          </p>
        </div>

        {loading && (
          <span className="text-xs text-gray-500">
            Updating...
          </span>
        )}
      </div>

      {/* Preview */}
      <div
        ref={containerRef}
        className="flex justify-center rounded-xl bg-gray-200 p-4"
      >
        {error ? (
          <div className="flex h-[500px] items-center justify-center text-sm text-red-500">
            {error}
          </div>
        ) : previewHtml ? (
          <div
            className="relative shrink-0"
            style={{
              width: `${scaledWidth}px`,
              height: `${scaledHeight}px`,
            }}
          >
            <iframe
              title="Resume Preview"
              srcDoc={previewHtml}
              className="absolute left-0 top-0 border-0 bg-white shadow-xl"
              style={{
                width: `${A4_WIDTH}px`,
                height: `${A4_HEIGHT}px`,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            />
          </div>
        ) : (
          <div className="flex h-[500px] items-center justify-center text-sm text-gray-500">
            Generating preview...
          </div>
        )}
      </div>
    </div>
  );
}