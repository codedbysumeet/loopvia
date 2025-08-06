import React, { useState } from "react";
import { storage } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const ResumeUploader = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [url, setUrl] = useState("");

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    const storageRef = ref(storage, `resumes/${file.name}`);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    setUrl(downloadURL);
    setUploading(false);
  };

  return (
    <div className="bg-white dark:bg-zinc-800 p-5 rounded-xl shadow-md md:col-span-2">
      <h2 className="text-xl font-semibold mb-2">Upload Your Resume</h2>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
      />
      <button
        onClick={handleUpload}
        disabled={uploading}
        className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        {uploading ? "Uploading..." : "Upload"}
      </button>
      {url && (
        <p className="mt-4 text-sm text-green-500">
          Uploaded! <a href={url} target="_blank" rel="noopener noreferrer" className="underline">View Resume</a>
        </p>
      )}
    </div>
  );
};

export default ResumeUploader;
