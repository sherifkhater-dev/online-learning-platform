import {
  useParams,
  useSearchParams,
  useNavigate,
  Link,
} from "react-router-dom";
import { DUMMY_COURSES, DUMMY_USER } from "../assets/assets";
import { useEffect, useState } from "react";
import {
  ChevronLeftIcon,
  ListVideoIcon,
  ChevronRightIcon,
  PlayIcon,
  FastForward,
} from "lucide-react";
import PlayerLessonInfo from "../components/player/PlayerLessonInfo";
import PlayerRightSidebar from "../components/player/PlayerRightSidebar";

//------------------------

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

const CoursePlayer = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState<CourseData | null>(null);
  const [currentLectureIndex, setCurrentLectureIndex] = useState(0);
  const [completedLectures, setComletedLectures] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  //---------
  const user = { user: DUMMY_USER as any };
  //-------------

  //fetching Course data
  useEffect(() => {
    if (!user) {
      return;
    }

    const fetchCourseAndProgress = async () => {
      const data = DUMMY_COURSES.find((course) => {
        return course._id === id;
      });
      setCourse(data || null);
      setLoading(false);
    };

    if (id) {
      fetchCourseAndProgress();
    }
  }, [id]);

  //------------------

  const activeLecture = course?.lectures?.[currentLectureIndex];
  const totalLectures = Math.max(course?.lectures?.length ?? 1, 1);

  //-------------------

  const handleSelectLecture = (index: number) => {
    if (!course?.lectures) {
      return;
    }

    setCurrentLectureIndex(index);
    const selectedId = course.lectures[index]?._id;

    if (selectedId) {
      setSearchParams({ lecture: selectedId });
    }

    setIsPlaying(true);
  };
  //--------

  function handlePrevLecture() {
    if (currentLectureIndex > 0) {
      handleSelectLecture(currentLectureIndex - 1);
    }
  }

  function handleNextLecture() {
    if (course?.lectures && currentLectureIndex < course.lectures.length - 1) {
      handleSelectLecture(currentLectureIndex + 1);
    }
  }

  const handleToggleCompletion = () => {
    if (!activeLecture) {
      return;
    }

    setComletedLectures((prev) => {
      if (prev.includes(activeLecture._id)) {
        return prev.filter((id) => {
          return id !== activeLecture._id;
        });
      } else {
        return [...prev, activeLecture._id];
      }
    });
  };
  //------------
  if (loading) {
    return (
      <div className="h-full w-full flex justify-center bg-white items-center">
        <div className="flex flex-col justify-center items-center">
          <div className="rounded-full border-t-transparent mb-3 w-10 h-10 animate-spin border-primary border-3 text-center flex justify-center" />
          <p className="text-secondary/45 text-sm font-semibold text-center">
            Loading Data ....
          </p>
        </div>
      </div>
    );
  }
  //--
  if (!course || !activeLecture) {
    return (
      <div className="h-full w-full bg-white flex items-center justify-center">
        <div className="text-center">
          <h2>Lecture Not Found</h2>
          <Link
            to={"/courses"}
            className="text-sm font-medium text-primary hover:underline"
          >
            Back To Courses
          </Link>
        </div>
      </div>
    );
  }
  //-----
  return (
    <div className="w-full h-full bg-white flex flex-col md:flex-row antialiased font-urbanist select-none">
      {/* Mobile / Tablet Lessons Drawer Toggle */}
      <div className="lg:hidden flex items-center justify-between px-4 py-2 border-b border-zinc-200 bg-zinc-50 shrink-0">
        <span className="text-sm font-medium text-secondary/80 truncate max-w-55">
          {course.title}
        </span>
        <button
          onClick={() => setSidebarOpen(true)}
          className="btn-lessons-toggle"
        >
          <ListVideoIcon className="w-3.5 h-3.5 fill-red-600" />
          <span>
            lessons ({currentLectureIndex + 1})/{totalLectures}
          </span>
        </button>
      </div>

      {/* Main Center Content Area */}
      <main className="flex-1 h-full min-w-0 overflow-y-auto px-4 sm:px-8 xl:px-12 py-6 sm:py-8 bg-white">
        <div className="max-w-4xl 2xl:max-w-5xl mx-auto w-full">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 text-xs text-secondary/65 tracking-wide mb-5">
            <Link
              to={"/courses"}
              className="hover:text-secondary transition text-[18px] hover:underline"
            >
              courses
            </Link>
            <span className="text-secondary/70">/</span>
            <Link
              to={`/courses/?category=${course.category}`}
              className="hover:text-secondary transition text-[18px] hover:underline"
            >
              {course.category}
            </Link>
            <span className="text-secondary/70">/</span>
            <span className="text-secondary font-semibold truncate text-[18px]">
              {course.title}
            </span>
          </div>
          {/* header row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight leading-tight">
                {activeLecture.title}
              </h1>
              <p className="text-xs sm:text-sm text-secondary/80 mt-1 truncate">
                {course.instructorName}
              </p>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 shrink-0 pt-1 self-start sm:self-auto">
              <button
                title="toggle curriculum playlist"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className={`hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-sm font-medium  ${sidebarOpen ? "bg-indigo-50 border-indigo-100 text-primary" : "bg-white border-zinc-200 text-secondary/80 hover:bg-zinc-50"}`}
              >
                <ListVideoIcon className="w-3.5 h-3.5" />
                <span>Play List</span>
              </button>
              <span className="text-[11px] font-medium text-secondary/80 uppercase tracking-wider">
                CHAPTER {currentLectureIndex + 1}/{totalLectures}
              </span>

              <div className="flex items-center gap-1">
                {/* previous btn */}
                <button
                  className="btn-nav-prev"
                  title="preview leeson"
                  disabled={currentLectureIndex === 0}
                  onClick={handlePrevLecture}
                >
                  <ChevronLeftIcon className="size-4" />
                </button>
                {/* next btn */}
                <button
                  className="btn-nav-next"
                  title="Next Lesson"
                  disabled={currentLectureIndex === totalLectures - 1}
                  onClick={handleNextLecture}
                >
                  <ChevronRightIcon className="size-4" />
                </button>
              </div>
            </div>
          </div>
          {/* video player stage */}
          <div className="relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-secondary border border-zinc-200">
            {isPlaying ? (
              <video
                key={activeLecture.videoUrl}
                src={activeLecture.videoUrl}
                controls
                autoPlay
                className="h-full w-full bg-black object-contain"
              />
            ) : (
              <div
                onClick={() => setIsPlaying(true)}
                className="h-full w-full cursor-pointer group"
              >
                <img
                  src={course.thumbnail || "/images/course_cover_1.jpg"}
                  alt={activeLecture.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex justify-center items-center bg-black/15 hover:bg-black/30 transition ">
                  <div className="h-16 w-16 rounded-full bg-white/80 flex items-center justify-center border border-whiter/80 group-hover:scale-105 transition">
                    <div className="w-12 h-12 rounded-full flex justify-center items-center bg-purple-400">
                      <PlayIcon className="size-5 fill-primary text-primary mt-0.5" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* lesson overview & completion */}
          <PlayerLessonInfo
            activeLecture={activeLecture}
            course={course}
            completedLectures={completedLectures}
            onToggleCompletion={handleToggleCompletion}
          />
        </div>
      </main>

      {/* Right Sidebar ---(Syllabus & Discussion) */}
      <PlayerRightSidebar
        course={course}
        currentLectureIndex={currentLectureIndex}
        completedLectures={completedLectures}
        onSelectLecture={(index) => {
          handleSelectLecture(index);

          if (typeof window !== "undefined" && window.innerWidth < 1024) {
            setSidebarOpen(false);
          }
        }}
        user={user}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
    </div>
  );
};

export default CoursePlayer;
