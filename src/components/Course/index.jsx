import React from "react";
import UserInfo from "../UserInfo";
import Star from "../Star";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import NumberDisplay from "../NumberDisplay";

const Course = ({ course, hot = false, reviewMode = false }) => {
  const isFree = !course?.price || course.price === 0;

  const CourseContent = (
    <div
      className={`group relative rounded-2xl border bg-white p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between h-full
      ${
        hot
          ? "border-blue-100 hover:border-blue-300 shadow-xs hover:shadow-md hover:-translate-y-0.5"
          : "border-slate-200/90 hover:border-blue-300 shadow-xs hover:shadow-md hover:-translate-y-0.5"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
            {course.name}
          </h3>
          <span
            className={`flex-shrink-0 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
              isFree
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                : "bg-orange-50 text-orange-700 border border-orange-200/80"
            }`}
          >
            {isFree ? (
              "Miễn phí"
            ) : (
              <>
                <NumberDisplay value={course.price} /> đ
              </>
            )}
          </span>
        </div>

        <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {course.description}
        </p>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <UserInfo user={course.creator} />
        <div className="flex items-center gap-2">
          <Star rating={course.star} />
          <FontAwesomeIcon
            icon={faArrowRight}
            className="text-xs text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all"
          />
        </div>
      </div>
    </div>
  );

  return reviewMode ? (
    CourseContent
  ) : (
    <Link to={`/courses/${course.id}`} className="no-underline block h-full">
      {CourseContent}
    </Link>
  );
};

export default Course;
