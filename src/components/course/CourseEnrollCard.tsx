import { CheckIcon, PlayIcon } from "lucide-react";
import { DUMMY_FEATURES } from "../../assets/assets";

export interface Lecture {
  _id: string;
  title: string;
  videoUrl: string;
  duration?: string;
  freePreview?: boolean;
}

export interface CourseDetailData {
  _id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  price: number;
  thumbnail: string;
  instructorName: string;
  lectures: Lecture[];
  enrolledStudents: string[];
}

interface CourseEnrollCardProps {
  course: CourseDetailData;
  isEnrolled: boolean;
  enrolling: boolean;
  onEnroll: () => void;
  onPreview: (video: { title: string; videoUrl: string }) => void;
}

const CourseEnrollCard = ({
  course,
  isEnrolled,
  enrolling,
  onEnroll,
  onPreview,
}: CourseEnrollCardProps) => {
  const hasFreePreview = course.lectures?.some((lec) => lec.freePreview);
  return (
    <div className="bg-white border border-zinc-200 rounded-xl">
      <div className="relative aspect-video rounded-t-lg overflow-hidden bg-secondary/5 group">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        {hasFreePreview && (
          <button
            className="video-overlay-btn"
            title="Watch Free Preview"
            onClick={() => {
              const firstPreview = course.lectures.find((lec) => {
                return lec.freePreview;
              });

              if (firstPreview) {
                onPreview({
                  title: firstPreview.title,
                  videoUrl: firstPreview.videoUrl,
                });
              }
            }}
          >
            <div className="play-circle">
              <PlayIcon className="size-4 fill-primary text-primary" />
            </div>
          </button>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-baseline justify-between">
          <span className="text-xl font-medium">
            {course.price === 0 ? "free" : `$ ${course.price}`}
          </span>
        </div>
        <button onClick={onEnroll} disabled={enrolling} className="btn-enroll">
          {enrolling
            ? "processing..."
            : isEnrolled
              ? "Go To Course"
              : course.price === 0
                ? "Enroll For Free"
                : "Enroll Now"}
        </button>

        <ul className="text-xs text-secondary/80 space-y-2 mt-4">
          {DUMMY_FEATURES.map((feat, index) => (
            <li key={index} className="flex items-center gap-2">
              <CheckIcon className="size-3.5 text-primary" />
              {feat}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CourseEnrollCard;
