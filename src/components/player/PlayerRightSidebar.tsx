import {
  CheckIcon,
  ChevronRightIcon,
  LockIcon,
  TrophyIcon,
  XIcon,
} from "lucide-react";

interface Lecture {
  _id: string;
  title: string;
  videoUrl: string;
  duration?: string;
  freePreview?: boolean;
}

interface CourseData {
  _id: string;
  title: string;
  description: string;
  category: string;
  instructorName: string;
  thumbnail: string;
  lectures: Lecture[];
}

interface PlayerRightSidebarProps {
  course: CourseData;
  currentLectureIndex: number;
  completedLectures: string[];
  onSelectLecture: (index: number) => void;
  user: any;
  isOpen?: boolean;
  onClose?: () => void;
}

const PlayerRightSidebar = ({
  course,
  currentLectureIndex,
  completedLectures,
  onSelectLecture,
  user,
  isOpen = true,
  onClose,
}: PlayerRightSidebarProps) => {
  if (!isOpen) {
    return null;
  }

  const totalLectures = Math.max(course.lectures?.length ?? 1, 1);
  const completedCount = completedLectures.length;

  //---------------
  const renderPlaylist = () => (
    <>
      {/* Course Title */}
      <h1 className="text-sm font-medium mb-6 leading-snug">{course.title}</h1>
      {/* Progress Bar Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-secondary/80">
          {completedCount / totalLectures}-completed
        </span>
        <TrophyIcon className="size-5 fill-amber-300 text-primary" />
      </div>
      {/* dynamic segmented progress bar */}
      <div className="flex">
        {Array.from({ length: totalLectures }).map((_, i) => {
          return (
            <div
              key={i}
              className={`flex-1 h-1.5 rounded-full transition-all ${i < completedCount ? "bg-primary" : "bg-secondary/5"}`}
            />
          );
        })}
      </div>
      {/* lessons / Chapter playlist */}
      <div className="space-y-2 pt-1.5">
        {course.lectures.map((lec, index) => {
          const isCompleted = completedLectures.includes(lec._id);
          const isActive = index === currentLectureIndex;
          const isLocked = !isCompleted && !isActive && !lec.freePreview;
          return (
            <button
              key={index}
              onClick={() => onSelectLecture(index)}
              className={`w-full text-left py-2.5 px-2.5 rounded-lg flex items-center justify-between gap-3 group transition ${isActive ? "bg-indigo-50/70 font-medium" : "hover:bg-zinc-50"}`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`size-6 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 transition ${isActive ? "border-2 border-primary text-primary bg-white" : isCompleted ? "border-2 border-primary text-primary bg-white" : "border border-zinc-300 text-secondary/45"}`}
                >
                  {index + 1}
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-xs transition truncate ${isActive ? "text-primary font-semibold" : isCompleted ? "text-secondary" : "text-secondary/80"}`}
                  >
                    {lec.title}
                  </p>
                  {lec.duration && (
                    <p className="text-[10px] text-secondary/45 mt-0.5">
                      {lec.duration}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {isCompleted && (
                  <CheckIcon className="w-3.5 h-3.5 bg-primary" />
                )}

                {isLocked && (
                  <LockIcon className="w-3.5 h-3.5 text-secondary/45" />
                )}
                <ChevronRightIcon
                  className={`w-3.5 h-3.5 transition ${isActive ? "text-primary" : "text-secondary/20 group-hover:text-secondary/65"}`}
                />
              </div>
            </button>
          );
        })}
      </div>
    </>
  );

  //-------------------
  return (
    <>
      {/* Desktop */}
      <aside className="player-sidebar-desktop">{renderPlaylist()}</aside>

      {/* Mobile & Tablet */}
      <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
        <div
          className="fixed inset-0 bg-secondary/40 transition-opacity"
          onClick={onClose}
        />
        <div className="player-sidebar-mobile-overlay">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-100">
            <span className="text-xs font-semibold uppercase tracking-wider">
              curriculum Playlist
            </span>
            <button onClick={onClose} className="btn-nav-icon" title="Close">
              <XIcon className="size-5" />
            </button>
          </div>
          {renderPlaylist()}
        </div>
      </div>
    </>
  );
};

export default PlayerRightSidebar;
