import React from "react";
import { useNavigate } from "react-router-dom";
import Avatar from "../Avatar";

const UserInfo = ({ user, className = "" }) => {
  const navigate = useNavigate();
  const fullName = `${user?.lastname || ""} ${user?.firstname || ""}`.trim() || "Người dùng";

  const isUserOnline = () => {
    if (!user?.lastOnline) return false;
    return Date.now() < new Date(user.lastOnline).getTime();
  };

  return (
    <span
      className={`inline-flex items-center gap-2 cursor-pointer group/user ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        navigate(`/users/${user?.id}`);
      }}
    >
      <span className="relative flex-shrink-0">
        <Avatar
          src={user?.avatar}
          name={fullName}
          sizeClass="w-7 h-7"
          textSizeClass="text-[11px]"
          className="group-hover/user:ring-blue-400 transition-all"
        />
        {isUserOnline() && (
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white"></span>
        )}
      </span>
      <span className="text-xs text-slate-600 group-hover/user:text-blue-600 transition-colors font-medium truncate">
        {localStorage.getItem("userId") === String(user?.id) ? "Bạn" : fullName}
      </span>
    </span>
  );
};

export default UserInfo;

export function UserAvartarOnly({ user, className = "" }) {
  const navigate = useNavigate();
  const fullName = `${user?.lastname || ""} ${user?.firstname || ""}`.trim() || "Người dùng";

  const isUserOnline = () => {
    if (!user?.lastOnline) return false;
    return Date.now() < new Date(user.lastOnline).getTime();
  };

  return (
    <span
      className={`inline-flex cursor-pointer ${className}`}
      onClick={() => navigate(`/users/${user?.id}`)}
    >
      <span className="relative flex-shrink-0">
        <Avatar
          src={user?.avatar}
          name={fullName}
          sizeClass="w-9 h-9"
          textSizeClass="text-xs"
          className="hover:ring-blue-400 transition-all"
        />
        {isUserOnline() && (
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white"></span>
        )}
      </span>
    </span>
  );
}
