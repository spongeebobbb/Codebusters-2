import React, { useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { cn } from '@/lib/utils';
import axios from 'axios';

const FileInput = React.forwardRef(({ className, onChange }, ref) => {
  const [fileName, setFileName] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      uploadFile(file);
    } else {
      setFileName(null);
    }
    // Forward the event to the parent form handler
    if (onChange) {
      onChange(e);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setFileName(file.name);
      uploadFile(file);
    }
  };

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    try {
      const response = await axios.post('/api/service-requests', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('File uploaded successfully:', response.data);
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };

  return (
    <div
      className={cn(
        "flex justify-center rounded-md border-2 border-dashed border-muted px-6 pt-5 pb-6 transition-colors duration-200 ease-in-out hover:border-primary",
        dragActive ? "border-primary" : "",
        className
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="space-y-1 text-center">
        <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
        <div className="flex text-sm text-muted-foreground">
          <label
            htmlFor="file-upload"
            className="relative cursor-pointer rounded-md font-medium text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 hover:text-primary/80"
          >
            <span>Upload a file</span>
            <input
              id="file-upload"
              name="file-upload"
              type="file"
              className="sr-only"
              onChange={handleFileChange}
            />
          </label>
        </div>
        {fileName && <p className="text-sm text-muted-foreground">Selected file: {fileName}</p>}
      </div>
    </div>
  );
});

FileInput.displayName = 'FileInput';

export { FileInput };