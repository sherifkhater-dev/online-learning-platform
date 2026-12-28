import { BookOpenIcon } from "lucide-react";
import { Link } from "react-router-dom";

export interface CourseData {
  _id: string;
  title: string;
  description: string;
  category: string;
  level: "beginner" | "intermediate" | "advanced";
  price: number;
  instructorName: string;
  lectures?: Array<{ _id: string; title: string; duration?: string }>;
  enrolledStudents?: string[];
  progressPercentage?: number;
  completedLecturesCount?: number;
  thumbnail: string;
}

interface CourseCardProps {
  course: CourseData;
  isEnrolled: boolean;
}

const CourseCard = ({ course, isEnrolled }: CourseCardProps) => {
  const lectureCount = course.lectures?.length || 0;
  const isFree = course.price === 0;
  return (
    <Link
      to={isEnrolled ? `/learn/${course._id}` : `/courses/${course._id}`}
      className="group course-card"
    >
      <div>
        {/* Thumbnail Header */}
        <div className="relative aspect-video w-full overflow-hidden bg-secondary/5">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
            loading="lazy"
          />

          {/* category & badges */}
          <div className="absolute top-3 right-3">
            <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-zinc-50 text-secondary/50 border border-zinc-100">
              {course.category}
            </span>
          </div>

          {/* progress */}
          {isEnrolled && typeof course.progressPercentage === "number" && (
            <div className="absolute bottom-2 left-3 right-3 bg-white p-2 rounded-lg border border-zinc-50">
              <div className="flex justify-between mb-1 font-semibold text-[10px]">
                <span>progress</span>
                <span className="text-primary tabular-nums">
                  {course.progressPercentage}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-secondary/50 rounded-full overflow-hidden">
                <div
                  className="h-full  rounded-full transition-all duration-300"
                  style={{
                    width: `${course.progressPercentage}%`,
                    backgroundColor: "blue",
                  }}
                />
              </div>
            </div>
          )}
        </div>
        {/* ----- content ------ */}
        <div className="p-5">
          <p className="text-xs font-medium mb-1.5 text-secondary/65">
            {course.instructorName}
          </p>
          <h3 className="course-card-title">{course.title}</h3>
          <p className="text-xs text-secondary/65 line-clamp-2 leading-relaxed">
            {course.description}
          </p>
        </div>
      </div>
      {/* ----course card footer--- */}
      <div className="flex justify-between items-center mt-auto p-5 border-zinc-100 border-t">
        {/* -left- */}
        <div className="text-secondary/70 text-xs  flex items-center gap-1.5">
          <BookOpenIcon className="w-3.5 h-3.5 text-primary/90" />
          <span>
            {lectureCount} {lectureCount === 1 ? "lesson" : "lessons"}
          </span>
        </div>
        {/* -right- */}
        <div className="flex items-center gap-3">
          {isFree ? (
            <span className="text-xs text-primary uppercase tracking-wider font-bold ">
              Free
            </span>
          ) : (
            <span className="text-sm font-bold tabular-nums">
              {course.price}
            </span>
          )}
        </div>
        {/* ---buy/continue--button-- */}
        <button className="btn-pill-primary">
          {isEnrolled
            ? course.progressPercentage === 100
              ? "completed"
              : "continue"
            : "details"}
        </button>
      </div>
    </Link>
  );
};

export default CourseCard;
