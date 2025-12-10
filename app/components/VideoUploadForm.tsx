'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

interface VideoUploadFormProps {
  onUploadComplete: (data: any) => void;
}

export default function VideoUploadForm({ onUploadComplete }: VideoUploadFormProps) {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [category, setCategory] = useState('tech');
  const [language, setLanguage] = useState('en');
  const [monetization, setMonetization] = useState(true);
  const [scheduleTime, setScheduleTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setVideoFile(acceptedFiles[0]);
      setVideoUrl('');
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'video/*': ['.mp4', '.mov', '.avi', '.mkv', '.webm']
    },
    maxFiles: 1
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!videoFile && !videoUrl) {
      alert('Please provide a video file or URL');
      return;
    }

    setLoading(true);
    setProgress('Analyzing video content...');

    try {
      const formData = new FormData();
      if (videoFile) {
        formData.append('video', videoFile);
      } else {
        formData.append('videoUrl', videoUrl);
      }
      formData.append('category', category);
      formData.append('language', language);
      formData.append('monetization', monetization.toString());
      if (scheduleTime) {
        formData.append('scheduleTime', scheduleTime);
      }

      setProgress('Generating SEO metadata...');

      const response = await fetch('/api/generate-metadata', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to generate metadata');
      }

      const metadata = await response.json();

      setProgress('Uploading to YouTube...');

      const uploadResponse = await fetch('/api/upload-youtube', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...metadata,
          videoFile: videoFile?.name,
          videoUrl,
          scheduleTime,
        }),
      });

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload to YouTube');
      }

      const uploadResult = await uploadResponse.json();

      onUploadComplete({
        ...metadata,
        ...uploadResult,
        scheduleTime,
      });

    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed: ' + (error as Error).message);
    } finally {
      setLoading(false);
      setProgress('');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Video Upload Section */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Video Source
          </label>

          {/* Dropzone */}
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
              isDragActive
                ? 'border-youtube-red bg-red-50'
                : 'border-gray-300 hover:border-youtube-red hover:bg-gray-50'
            }`}
          >
            <input {...getInputProps()} />
            <svg className="w-12 h-12 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            {videoFile ? (
              <p className="text-sm text-gray-700 font-medium">{videoFile.name}</p>
            ) : (
              <>
                <p className="text-sm text-gray-600">
                  {isDragActive ? 'Drop the video here' : 'Drag & drop a video file'}
                </p>
                <p className="text-xs text-gray-500 mt-1">or click to browse</p>
              </>
            )}
          </div>

          {/* OR Divider */}
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">OR</span>
            </div>
          </div>

          {/* Video URL Input */}
          <input
            type="url"
            placeholder="Enter video URL"
            value={videoUrl}
            onChange={(e) => {
              setVideoUrl(e.target.value);
              if (e.target.value) setVideoFile(null);
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-youtube-red focus:border-transparent"
          />
        </div>

        {/* Category Selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-youtube-red focus:border-transparent"
          >
            <option value="tech">Tech</option>
            <option value="vlog">Vlog</option>
            <option value="shorts">Shorts</option>
            <option value="gaming">Gaming</option>
            <option value="tutorial">Tutorial</option>
            <option value="education">Education</option>
            <option value="entertainment">Entertainment</option>
            <option value="music">Music</option>
          </select>
        </div>

        {/* Language Selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Language
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-youtube-red focus:border-transparent"
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="hi">Hindi</option>
            <option value="ar">Arabic</option>
            <option value="pt">Portuguese</option>
            <option value="zh">Chinese</option>
            <option value="ja">Japanese</option>
            <option value="ko">Korean</option>
          </select>
        </div>

        {/* Monetization Toggle */}
        <div className="flex items-center">
          <input
            type="checkbox"
            id="monetization"
            checked={monetization}
            onChange={(e) => setMonetization(e.target.checked)}
            className="w-4 h-4 text-youtube-red border-gray-300 rounded focus:ring-youtube-red"
          />
          <label htmlFor="monetization" className="ml-2 text-sm font-medium text-gray-700">
            Enable Monetization
          </label>
        </div>

        {/* Schedule Time */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Schedule Publish Time (Optional)
          </label>
          <input
            type="datetime-local"
            value={scheduleTime}
            onChange={(e) => setScheduleTime(e.target.value)}
            min={new Date().toISOString().slice(0, 16)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-youtube-red focus:border-transparent"
          />
        </div>

        {/* Progress Indicator */}
        {loading && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="animate-spin h-5 w-5 text-blue-600 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="text-sm font-medium text-blue-900">{progress}</span>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || (!videoFile && !videoUrl)}
          className="w-full bg-youtube-red hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            <>
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" />
              </svg>
              Upload to YouTube
            </>
          )}
        </button>
      </form>
    </div>
  );
}
