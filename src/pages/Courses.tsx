import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { DUMMY_COURSES, DUMMY_USER } from "../assets/assets";
import type { CourseData } from "../components/CourseCard";
import { SearchIcon, BookOpenIcon } from "lucide-react";
import CourseCard from "../components/CourseCard";

const Courses = () => {
  const user = { user: DUMMY_USER as any };
  const [searchParams, setSearchParams] = useSearchParams({});
  const [coursesFilter, setCoursesFilter] = useState<CourseData[]>([]);
  const [allCourses, setAllCourses] = useState<CourseData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState<string>(
    searchParams.get("category") || "All",
  );

  useEffect(() => {
    setAllCourses(DUMMY_COURSES as any);
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    allCourses?.forEach((c) => {
      if (c.category?.trim()) {
        set.add(c.category.trim());
      }
    });

    return ["All", ...Array.from(set)];
  }, [allCourses]);

  // filtering
  useEffect(() => {
    const fetchCourses = async () => {
      // filtering logic
      const filtered = allCourses.filter((course) => {
        const matchesCategory =
          category === "All" || course.category === category;

        const searchTerm = search.trim().toLowerCase();

        const matchesSearch =
          !searchTerm ||
          [
            course.title,
            course.description,
            course.category,
            course.instructorName,
          ].some((value) => {
            return value?.toLowerCase().includes(searchTerm);
          });

        return matchesCategory && matchesSearch;
      });

      setCoursesFilter(filtered);
      setLoading(false);
    };

    fetchCourses();
  }, [search, category, allCourses]);

  const handleReset = () => {
    setSearch("");
    setCategory("All");
    setSearchParams({});
  };

  return (
    <div className="mb-20 bg-white min-h-screen">
      {/* page header */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 pt-10 max-w-7xl">
        <h1 className="text-2xl font-medium tracking-tight text-secondary">
          All Courses & Curriculums
        </h1>
        <p className="mt-1.5 text-sm text-secondary/65">
          Explore our catalog of courses and curriculums.
        </p>
      </div>
      {/* -----Filter & courses---- */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* search */}
        <div className="relative flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between mb-5 max-w-md">
          <SearchIcon className="size-4 absolute left-3 top-2.5 text-secondary/45" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Courses, instructors, topics... "
            className="search-input"
          />
        </div>

        {/* Category List */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? allCourses.length
                : allCourses.filter((c) => c.category === cat).length;

            const isSelected = category === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-sm font-medium rounded transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${isSelected ? "bg-primary text-white" : "bg-zinc-50 text-secondary/80 hover:bg-secondary/5 hover:text-secondary border border-zinc-200"}`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 text-[10px] rounded-full tabular-nums ${isSelected ? "bg-white/20 text-white" : "bg-secondary/70 text-secondary/80"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Display Course */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => {
              return (
                <div
                  key={i}
                  className="h-72 rounded-xl bg-zinc-50 animate-pulse border border-zinc-200"
                ></div>
              );
            })}
          </div>
        ) : coursesFilter.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursesFilter.map((c) => {
              return (
                <CourseCard
                  key={c._id}
                  course={c}
                  isEnrolled={Boolean(
                    user && c.enrolledStudents?.includes(user.user._id),
                  )}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 rounded-xl bg-[#f8fafc] border border-dashed border-zinc-200">
            <BookOpenIcon className="w-10 h-10 text-secondary/45 mx-auto mb-2" />
            <h3>No Course Match Your Filter</h3>
            <p>
              Try adjusting your search query, or reset the filters to see all
              available curriculum
            </p>
            <button
              type="button"
              className="btn-reset-filters"
              onClick={handleReset}
            >
              Reset All Filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Courses;
