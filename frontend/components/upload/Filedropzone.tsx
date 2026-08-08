"use client";

import React, { useRef, useState } from "react";
import { FileUp, Check } from "lucide-react";
import { uploadFile } from "@/lib/api";

type UploadResponse = {
  resume_id: number;
  message: string;
};

type Props = {
  onUploadSuccess: (data: UploadResponse) => void;
};

const Filedropzone = ({ onUploadSuccess }: Props) => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    setFile(selectedFile);
    setLoading(true);
    setUploaded(false);

    try {
      const data = await uploadFile<UploadResponse>(
        "/resume/upload",
        selectedFile
      );

      setUploaded(true);

      onUploadSuccess(data);

    } catch (error) {
      console.error(error);
      setUploaded(false);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

      {/* Heading */}
      <div className="flex items-center gap-2">
        <span className="w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center text-white bg-gradient-to-b from-[#03a9f4] to-[#0288d1]">
          1
        </span>

        <span className="font-semibold text-gray-900 text-sm">
          Upload Your CV
        </span>
      </div>

      {/* Upload Area */}
      <div
        onClick={!loading ? handleClick : undefined}
        className={`
          mt-3
          border-2
          border-dashed
          rounded-xl
          cursor-pointer
          text-center
          p-7
          transition-all
          duration-200

          ${
            uploaded
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200 hover:border-blue-400 hover:bg-blue-50/40"
          }
        `}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={handleUpload}
        />

        {/* Loading */}
        {loading ? (
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full border-4 border-blue-100 border-t-blue-500 animate-spin" />

            <p className="text-sm text-blue-600 font-semibold mt-3">
              Uploading...
            </p>
          </div>

        ) : uploaded && file ? (

          /* Upload Successful */
          <div className="flex flex-col items-center">

            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center mb-3">
              <Check className="text-white w-7 h-7" />
            </div>

            <p className="text-blue-600 font-semibold text-sm">
              {file.name}
            </p>

            <p className="text-gray-400 text-xs mt-2">
              Click to replace
            </p>

          </div>

        ) : (

          /* Initial State */
          <div className="flex flex-col items-center text-gray-400">

            <FileUp className="h-12 w-12" />

            <span className="text-sm font-semibold mt-2">
              Click to upload PDF or DOCX
            </span>

            <span className="text-xs mt-1">
              Your formatting is preserved
            </span>

          </div>
        )}
      </div>
    </div>
  );
};

export default Filedropzone;