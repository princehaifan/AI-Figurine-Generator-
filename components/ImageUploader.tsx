
import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  previewUrl: string | null;
  disabled: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, previewUrl, disabled }) => {
  const [dragOver, setDragOver] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onImageSelect(acceptedFiles[0]);
    }
    setDragOver(false);
  }, [onImageSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'] },
    multiple: false,
    disabled: disabled,
    onDragEnter: () => setDragOver(true),
    onDragLeave: () => setDragOver(false),
  });

  const baseClasses = "w-full max-w-sm aspect-square rounded-xl border-2 border-dashed border-slate-600 flex flex-col justify-center items-center text-center p-4 cursor-pointer transition-all duration-300";
  const activeClasses = isDragActive || dragOver ? "border-indigo-500 bg-slate-800/80 scale-105" : "bg-slate-800/50 hover:border-slate-500 hover:bg-slate-800";

  return (
    <div {...getRootProps()} className={`${baseClasses} ${disabled ? 'cursor-not-allowed opacity-50' : activeClasses}`}>
      <input {...getInputProps()} aria-label="Image uploader" />
      {previewUrl ? (
        <img src={previewUrl} alt="Preview" className="max-h-full max-w-full object-contain rounded-lg" />
      ) : (
        <div className="flex flex-col items-center text-slate-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="font-semibold">Drag & drop an image here</p>
          <p className="text-sm">or click to select a file</p>
          <p className="text-xs mt-2 text-slate-500">(PNG, JPG, WEBP, etc.)</p>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
