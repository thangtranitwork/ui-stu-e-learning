import { memo } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

function Tag({ tag, createMode = false, onRemove }) {
  const navigate = useNavigate();
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-200/80 hover:bg-blue-100 transition-colors cursor-pointer">
      {createMode ? (
        <>
          {tag.name}
          <FontAwesomeIcon icon={faXmark} className="text-[10px] hover:text-red-600 transition-colors" onClick={onRemove} />
        </>
      ) : (
        <span onClick={(e) => { e.stopPropagation(); e.preventDefault(); navigate(`/posts/tag/${tag.name}`); }}>
          #{tag.name}
        </span>
      )}
    </span>
  );
}
export default memo(Tag);
