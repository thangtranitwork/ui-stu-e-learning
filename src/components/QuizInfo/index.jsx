import React, { memo } from "react";
import UserInfo from "../UserInfo";
import Button from "../Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleQuestion, faClock, faPlay, faUsers } from "@fortawesome/free-solid-svg-icons";
import TimeDisplay from "../TimeDisplay";

const QuizInfo = ({ quiz, hot = false }) => {
  return (
    <div
      className={`relative rounded-2xl border bg-white p-5 transition-all duration-200 group hover:shadow-md hover:-translate-y-0.5
      ${hot ? "border-emerald-200/70 hover:border-emerald-300" : "border-slate-200/90 hover:border-blue-300"}`}
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
          {quiz?.name}
        </h3>
        {hot && (
          <span className="flex-shrink-0 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            HOT
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 mb-2.5">
        <UserInfo user={quiz?.user} />
        <TimeDisplay time={quiz?.createdTime} className="text-xs text-slate-400" />
      </div>

      <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">
        {quiz?.description}
      </p>

      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-4">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 rounded-lg font-medium">
          <FontAwesomeIcon icon={faCircleQuestion} className="text-blue-500" />
          {quiz?.numberOfQuestions} câu
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 rounded-lg font-medium">
          <FontAwesomeIcon icon={faClock} className="text-amber-500" />
          {quiz?.duration}s
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 rounded-lg font-medium">
          <FontAwesomeIcon icon={faUsers} className="text-emerald-500" />
          {quiz?.playedTimes} lượt
        </span>
      </div>

      <Button
        to={`/quizzes/${quiz?.id}`}
        primary
        small
        className="w-full"
        rightIcon={<FontAwesomeIcon icon={faPlay} className="text-[10px]" />}
      >
        Bắt đầu làm bài
      </Button>
    </div>
  );
};

export default memo(QuizInfo);
