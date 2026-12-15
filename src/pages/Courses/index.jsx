import React, { useEffect, useState } from "react";
import Course from "../../components/Course";
import { BACKEND_BASE_URL } from "../../constant";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { faFire, faMagnifyingGlass, faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Pagination from "../../components/Pagination";

export default function Courses() {
  const [hottestCourses, setHottestCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [tab, setTab] = useState(0);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    document.title = "Khoá học";
  }, []);

  useEffect(() => {
    fetch(`${BACKEND_BASE_URL}/api/courses/hottest`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.code === 200) setHottestCourses(data.body);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 py-8">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs">
            {[
              "Mới nhất",
              ...(localStorage.getItem("scope")?.includes("CONTRIBUTOR") ? ["Của bạn"] : []),
              "Đã học",
            ].map((label, i) => (
              <button
                key={i}
                onClick={() => setTab(i)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer border-0
                  ${
                    tab === i
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <Input
              small
              full
              type="search"
              placeholder="Tìm khoá học..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              actionIcon={<FontAwesomeIcon icon={faMagnifyingGlass} />}
              className="sm:w-64"
            />
            {localStorage.getItem("scope")?.includes("CONTRIBUTOR") && (
              <Button to="new" primary small leftIcon={<FontAwesomeIcon icon={faPenToSquare} />}>
                Tạo mới
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Hot Courses Sidebar */}
          <div className="lg:col-span-4 lg:order-2">
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs sticky top-20">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-200/70 flex items-center justify-center text-orange-600 text-sm">
                  <FontAwesomeIcon icon={faFire} />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Nổi bật nhất</h2>
              </div>
              <div className="space-y-3.5">
                {hottestCourses.map((course) => (
                  <Course hot course={course} key={course.id} />
                ))}
              </div>
            </section>
          </div>

          {/* Main List */}
          <div className="lg:col-span-8 lg:order-1">
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs">
              <h2 className="text-xl font-bold text-slate-900 mb-5">
                {tab === 0 ? "Khoá học mới nhất" : tab === 1 ? "Khoá học của bạn" : "Khoá học đã học"}
              </h2>
              <div className="space-y-3.5">
                {tab === 0 && (
                  <Pagination
                    searchQuery={`name=${searchQuery}`}
                    render={(course) => <Course course={course} key={course.id} />}
                    url={`${BACKEND_BASE_URL}/api/courses/search`}
                  />
                )}
                {tab === 1 && (
                  <Pagination
                    render={(course, i) => <Course key={i} course={course} />}
                    url={`${BACKEND_BASE_URL}/api/users/${userId}/courses/created`}
                  />
                )}
                {tab === 2 && (
                  <Pagination
                    render={(course, i) => <Course key={i} course={course} />}
                    url={`${BACKEND_BASE_URL}/api/users/${userId}/courses/learned`}
                  />
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
