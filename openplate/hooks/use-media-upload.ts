"use client";

import { useState } from "react";

export function useMediaUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  async function upload(_file: File) {
    setIsUploading(true);
    setProgress(0);
    // Upload implementation placeholder
    setIsUploading(false);
    setProgress(100);
  }

  return { upload, isUploading, progress };
}
