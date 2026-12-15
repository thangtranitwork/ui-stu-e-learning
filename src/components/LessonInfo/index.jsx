import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faSquareCheck } from "@fortawesome/free-solid-svg-icons";

export default function LessonInfo({ lesson, index, courseId, disable, editing, onClick }) {
  const LessonContent = (
    <div onClick={onClick}
      className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 group cursor-pointer
        ${lesson.completed ? "bg-emerald-500/5 border-emerald-500/20" : "bg-white border-slate-200/80"}
        ${disable ? "opacity-50 pointer-events-none" : "hover:border-white/20 hover:bg-slate-50"}
        ${editing ? "ring-2 ring-indigo-500/30 border-indigo-500/30" : ""}`}>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0
        ${lesson.completed ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-100 text-slate-400"}`}>
        {index}
      </div>
      <span className="flex-1 text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors truncate">{lesson.name}</span>
      <div className="flex-shrink-0 text-sm">
        {editing ? (
          <FontAwesomeIcon icon={faPenToSquare} className="text-blue-600" />
        ) : (
          lesson.completed && <FontAwesomeIcon icon={faSquareCheck} className="text-emerald-400" />
        )}
      </div>
    </div>
  );

  return disable || editing ? (
    LessonContent
  ) : (
    <Link to={`/courses/${courseId}/lessons/${lesson.id}`} className="no-underline block">
      {LessonContent}
    </Link>
  );
}
