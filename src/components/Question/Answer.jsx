import React from "react";

const colors = [
  "bg-blue-50 border-blue-200 hover:border-blue-400 hover:bg-blue-100/70",
  "bg-rose-50 border-rose-200 hover:border-rose-400 hover:bg-rose-100/70",
  "bg-amber-50 border-amber-200 hover:border-amber-400 hover:bg-amber-100/70",
  "bg-emerald-50 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-100/70",
];

const Answer = ({ answer, onAnswerSelect, isCorrect, isChosen, isDisabled, index }) => {
  let stateClass = "";
  if (isDisabled) {
    if (isCorrect) {
      stateClass = "!bg-emerald-100 !border-emerald-500 ring-2 ring-emerald-500/30 !text-emerald-950";
    } else if (isChosen && !isCorrect) {
      stateClass = "!bg-red-100 !border-red-500 ring-2 ring-red-500/30 !text-red-950";
    } else {
      stateClass = "opacity-55";
    }
  } else if (isChosen) {
    stateClass = "ring-2 ring-blue-600 !border-blue-600 shadow-sm";
  }

  return (
    <div
      className={`${colors[index % 4]} border rounded-xl p-4 cursor-pointer transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]
        ${isDisabled ? "pointer-events-none" : ""} ${stateClass}`}
      onClick={() => !isDisabled && onAnswerSelect(answer.id)}
    >
      <p className="text-sm font-semibold text-slate-900 text-center">{answer.text}</p>
    </div>
  );
};

export default Answer;
