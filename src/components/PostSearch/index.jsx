import { Link } from "react-router-dom";
import UserInfo from "../UserInfo";
import TimeDisplay from "../TimeDisplay";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faHeart } from "@fortawesome/free-solid-svg-icons";
import Tag from "../Tag";

export default function PostSearch({ post, hot }) {
  return (
    <Link to={`/posts/${post.id}`} className="no-underline block">
      <div
        className={`rounded-2xl border bg-white p-5 transition-all duration-200 group cursor-pointer hover:shadow-md hover:-translate-y-0.5
        ${hot ? "border-blue-100 hover:border-blue-300" : "border-slate-200/90 hover:border-blue-300"}`}
      >
        <div className="flex items-start justify-between gap-3 mb-2">
          <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
            {post.title}
          </h4>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <UserInfo user={post.creator} />
          <TimeDisplay time={post.createdAt} className="text-xs text-slate-400" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap gap-1.5">
            {post.tags?.map((t) => (
              <Tag key={t.id} tag={t} />
            ))}
          </div>
          <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1">
              <FontAwesomeIcon icon={faHeart} className="text-rose-500" />
              {post.likeCount}
            </span>
            <span className="inline-flex items-center gap-1">
              <FontAwesomeIcon icon={faEye} className="text-slate-400" />
              {post.viewCount}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
