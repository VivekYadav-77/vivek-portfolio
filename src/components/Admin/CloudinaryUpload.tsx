"use client";
import { useState } from "react";

interface CloudinaryUploadProps {
  onUploadSuccess: (url: string, publicId?: string) => void;
  folder?: string;
  type?: "image" | "pdf";
  buttonText?: string;
}

export default function CloudinaryUpload({ 
  onUploadSuccess, 
  folder = "general", 
  type = "image", 
  buttonText = "UPLOAD FILE" 
}: CloudinaryUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);
    formData.append("type", type);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (res.ok && data.success) {
        onUploadSuccess(data.data.secureUrl, data.data.publicId);
      } else {
        setError(data.error || "Upload failed");
      }
    } catch (err: any) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="relative border border-green-500/50 p-4 bg-black">
      <input
        type="file"
        accept={type === "image" ? "image/png, image/jpeg, image/webp, image/gif" : "application/pdf"}
        onChange={handleFileChange}
        disabled={uploading}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
      />
      <div className="flex flex-col items-center justify-center gap-2 text-green-500 font-mono text-sm pointer-events-none">
        {uploading ? (
          <span className="animate-pulse">UPLOADING...</span>
        ) : (
          <>
            <span className="material-symbols-outlined text-2xl">cloud_upload</span>
            <span>[{buttonText}]</span>
            {error && <span className="text-red-500 text-xs mt-2">{error}</span>}
          </>
        )}
      </div>
    </div>
  );
}
