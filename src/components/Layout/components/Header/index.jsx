import React, { useCallback, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useLocation } from "react-router-dom";
import {
  faCircleUser,
  faGraduationCap,
  faMessage,
  faRightFromBracket,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import { getToken } from "../../../../App";
import { Stomp } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { BACKEND_BASE_URL } from "../../../../constant";

const NAV_ITEMS = [
  { to: "/", label: "Trang chủ" },
  { to: "/courses", label: "Khoá học" },
  { to: "/quizzes", label: "Trắc nghiệm" },
  { to: "/posts", label: "Thảo luận" },
];

const Header = () => {
  const toggler = useRef();
  const location = useLocation();
  const hasToken = getToken() !== null;
  const [notReadMessagesCount, setNotReadMessagesCount] = useState(0);
  const [stompClient, setStompClient] = useState(null);

  const userId = localStorage.getItem("userId");
  const handleLinkClick = () => {
    if (toggler.current?.checked) {
      toggler.current.checked = false;
    }
  };

  const setupWebSocket = useCallback(() => {
    if (!userId) return;
    const client = Stomp.over(() => new SockJS(`${BACKEND_BASE_URL}/ws`));
    client.debug = () => {};
    client.connect(
      {},
      () => {
        setStompClient(client);
        client.subscribe(`/user/${userId}/chat/count`, (c) => {
          setNotReadMessagesCount(JSON.parse(c.body));
        });
      },
      () => {}
    );
  }, [userId]);

  useEffect(() => {
    if (!hasToken) return;
    const fetchNotReadMessagesCount = async () => {
      try {
        const response = await fetch(
          `${BACKEND_BASE_URL}/api/chat/notReadMessagesCount`,
          {
            method: "GET",
            headers: { Authorization: `Bearer ${getToken()}` },
          }
        );
        const data = await response.json();
        if (data.code === 200) {
          setNotReadMessagesCount(data.body);
          setupWebSocket();
        }
      } catch (error) {
        console.error("Error:", error);
      }
    };
    fetchNotReadMessagesCount();
    return () => {
      if (stompClient) {
        stompClient.disconnect();
      }
    };
  }, [hasToken, setupWebSocket]);

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-all duration-200">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-sm group-hover:bg-blue-700 transition-colors">
            <FontAwesomeIcon icon={faGraduationCap} className="text-base" />
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-extrabold text-base text-slate-900 tracking-tight">
              STU E-Learning
            </span>
            <span className="text-[11px] font-medium text-slate-400">
              Nền tảng học tập trực tuyến
            </span>
          </div>
        </Link>

        {/* Mobile Toggle */}
        <input type="checkbox" id="toggler" ref={toggler} className="hidden peer" />
        <label
          htmlFor="toggler"
          className="md:hidden relative cursor-pointer w-10 h-10 flex flex-col justify-center items-center gap-[5px] z-50 rounded-lg hover:bg-slate-100"
        >
          <div className="w-5 h-[2px] bg-slate-700 rounded transition-transform origin-center peer-checked:rotate-45 peer-checked:translate-y-[7px]"></div>
          <div className="w-5 h-[2px] bg-slate-700 rounded transition-opacity peer-checked:opacity-0"></div>
          <div className="w-5 h-[2px] bg-slate-700 rounded transition-transform origin-center peer-checked:-rotate-45 peer-checked:-translate-y-[7px]"></div>
          {notReadMessagesCount > 0 && (
            <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 rounded-full ring-2 ring-white">
              {notReadMessagesCount}
            </span>
          )}
        </label>

        {/* Navigation */}
        <nav className="fixed inset-0 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center gap-4 opacity-0 pointer-events-none transition-opacity duration-200 peer-checked:opacity-100 peer-checked:pointer-events-auto md:static md:bg-transparent md:backdrop-blur-none md:flex-row md:opacity-100 md:pointer-events-auto md:w-auto md:gap-1.5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={handleLinkClick}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                isActive(item.to)
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {!hasToken ? (
            <div className="flex flex-col md:flex-row items-center gap-2.5 mt-4 md:mt-0 md:ml-4 border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-4">
              <Link
                to="/login"
                onClick={handleLinkClick}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                Đăng nhập
              </Link>
              <Link
                to="/register"
                onClick={handleLinkClick}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
              >
                Đăng ký
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2 mt-4 md:mt-0 md:ml-4 border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-4">
              {localStorage.getItem("scope")?.includes("ADMIN") && (
                <Link
                  to="/admin"
                  onClick={handleLinkClick}
                  title="Quản trị hệ thống"
                  className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all ${
                    isActive("/admin")
                      ? "bg-blue-50 text-blue-600"
                      : "bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600"
                  }`}
                >
                  <FontAwesomeIcon icon={faShieldHalved} className="text-sm" />
                </Link>
              )}

              <Link
                to="/chat"
                onClick={handleLinkClick}
                title="Tin nhắn"
                className={`relative w-9 h-9 flex items-center justify-center rounded-lg transition-all ${
                  isActive("/chat")
                    ? "bg-blue-50 text-blue-600"
                    : "bg-slate-100 hover:bg-slate-200/80 text-slate-600 hover:text-slate-900"
                }`}
              >
                <FontAwesomeIcon icon={faMessage} className="text-sm" />
                {notReadMessagesCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                    {notReadMessagesCount}
                  </span>
                )}
              </Link>

              <Link
                to="/profile"
                onClick={handleLinkClick}
                title="Hồ sơ cá nhân"
                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all ${
                  isActive("/profile")
                    ? "bg-blue-50 text-blue-600"
                    : "bg-slate-100 hover:bg-slate-200/80 text-slate-600 hover:text-slate-900"
                }`}
              >
                <FontAwesomeIcon icon={faCircleUser} className="text-base" />
              </Link>

              <Link
                to="/logout"
                onClick={handleLinkClick}
                title="Đăng xuất"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-all"
              >
                <FontAwesomeIcon icon={faRightFromBracket} className="text-sm" />
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
