import React, { useEffect, useState } from "react";
import { BACKEND_BASE_URL } from "../../constant";
import Course from "../../components/Course";
import QuizInfo from "../../components/QuizInfo";
import PostSearch from "../../components/PostSearch";
import Button from "../../components/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBookOpen,
  faClipboardCheck,
  faComments,
  faFire,
} from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  useEffect(() => {
    document.title = "STU E-Learning";
  }, []);

  const [hottestCourses, setHottestCourses] = useState([]);
  const [hottestQuizzes, setHottestQuizzes] = useState([]);
  const [hottestPosts, setHottestPosts] = useState([]);

  useEffect(() => {
    const fetchData = async (url, setter) => {
      try {
        const r = await fetch(url, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        const d = await r.json();
        if (d.code === 200) setter(d.body);
      } catch (e) {
        console.error(e);
      }
    };
    fetchData(`${BACKEND_BASE_URL}/api/courses/hottest`, setHottestCourses);
    fetchData(`${BACKEND_BASE_URL}/api/quizzes/hottest`, setHottestQuizzes);
    fetchData(`${BACKEND_BASE_URL}/api/posts/hottest`, setHottestPosts);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 pb-12">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-blue-50/80 via-white to-[#F8FAFC] py-14 sm:py-18">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-5">
            Nền tảng học tập dành cho sinh viên STU
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4 leading-tight">
            Khám phá <span className="text-blue-600">Tri Thức Mới</span> mỗi ngày
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-base sm:text-lg mb-8 leading-relaxed">
            Học tập qua các khóa học thực chiến, luyện tập trắc nghiệm tương tác và trao đổi kiến thức cùng cộng đồng.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              to="/courses"
              primary
              large
              rightIcon={<FontAwesomeIcon icon={faArrowRight} className="text-xs" />}
            >
              Khám phá khoá học
            </Button>
            <Button
              to="/quizzes"
              outline
              large
              leftIcon={<FontAwesomeIcon icon={faClipboardCheck} className="text-blue-600" />}
            >
              Làm bài trắc nghiệm
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            {/* Courses */}
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200/70 flex items-center justify-center text-orange-600">
                    <FontAwesomeIcon icon={faFire} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Khóa học nổi bật</h2>
                    <p className="text-xs text-slate-500">Các khóa học được quan tâm nhiều nhất</p>
                  </div>
                </div>
                <Button to="/courses" outline small>
                  Xem tất cả
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {hottestCourses.map((course) => (
                  <Course hot course={course} key={course.id} />
                ))}
              </div>
            </section>

            {/* Posts */}
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/70 flex items-center justify-center text-blue-600">
                    <FontAwesomeIcon icon={faComments} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Thảo luận nổi bật</h2>
                    <p className="text-xs text-slate-500">Chia sẻ kinh nghiệm và hỏi đáp</p>
                  </div>
                </div>
                <Button to="/posts" outline small>
                  Xem tất cả
                </Button>
              </div>
              <div className="flex flex-col gap-3.5">
                {hottestPosts.map((post) => (
                  <PostSearch hot post={post} key={post.id} />
                ))}
              </div>
            </section>
          </div>

          {/* Quizzes Sidebar */}
          <div className="lg:col-span-4">
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs sticky top-20">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-600">
                    <FontAwesomeIcon icon={faBookOpen} />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">Trắc nghiệm HOT</h2>
                </div>
                <Button to="/quizzes" noBackground small>
                  Tất cả
                </Button>
              </div>
              <div className="flex flex-col gap-3.5">
                {hottestQuizzes.map((quiz) => (
                  <QuizInfo hot quiz={quiz} key={quiz.id} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
