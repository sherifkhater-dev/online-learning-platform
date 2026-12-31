import { XIcon } from "lucide-react";
import { useEffect, useRef } from "react";

interface CoursePreviewModalProps {
  previewVideo: { title: string; videoUrl: string } | null;
  onClose: () => void;
}

const CoursePreviewModal = ({
  previewVideo,
  onClose,
}: CoursePreviewModalProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!previewVideo) {
      return;
    }
    const prev = (document.activeElement as HTMLElement) || null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [previewVideo, onClose]);

  if (!previewVideo) {
    return null;
  }

  return (
    // overlay
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-secondary/60">
      {/* modal container */}
      <div className="relative w-full max-w-3xl rounded-xl bg-white overflow-hidden border border-zinc-200">
        {/* Header */}
        <div className="flex items-center justify-between p-3.5 border-b border-zinc-100 bg-[#f8fafc]">
          <span className="text-secondary font-semibold text-sm">
            {previewVideo.title}
          </span>
          <button onClick={onClose} className="btn-icon-subtle">
            <XIcon className="size-4" />
          </button>
        </div>
        {/* video content */}
        <div className="bg-black aspect-video">
          <video
            src={previewVideo.videoUrl}
            autoPlay
            controls
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default CoursePreviewModal;
