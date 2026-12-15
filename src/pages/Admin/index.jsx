import { useState } from "react";
import Pagination from "../../components/Pagination";
import { BACKEND_BASE_URL } from "../../constant";
import UserAdminView from "../../components/UserAdminView";
import ForbiddenWordsManage from "../../components/ForbiddenWordsManage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers, faBan, faShieldHalved } from "@fortawesome/free-solid-svg-icons";

export default function Admin() {
  const [tab, setTab] = useState(0);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-xs">
          <header className="mb-6 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3 mb-1.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                <FontAwesomeIcon icon={faShieldHalved} className="text-lg" />
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Quản Trị Hệ Thống
              </h1>
              <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">
                Admin
              </span>
            </div>
            <p className="text-slate-500 text-sm">
              Quản lý tài khoản người dùng, phân quyền và từ khóa kiểm duyệt
            </p>
          </header>

          <div className="inline-flex bg-slate-100 p-1 rounded-xl mb-6 border border-slate-200/80">
            <button
              onClick={() => setTab(0)}
              className={`flex items-center gap-2 py-2 px-4 rounded-lg text-sm font-semibold transition-all cursor-pointer border-0 ${
                tab === 0
                  ? "bg-white text-blue-600 shadow-xs"
                  : "bg-transparent text-slate-600 hover:text-slate-900"
              }`}
            >
              <FontAwesomeIcon icon={faUsers} /> Người dùng
            </button>
            <button
              onClick={() => setTab(1)}
              className={`flex items-center gap-2 py-2 px-4 rounded-lg text-sm font-semibold transition-all cursor-pointer border-0 ${
                tab === 1
                  ? "bg-white text-blue-600 shadow-xs"
                  : "bg-transparent text-slate-600 hover:text-slate-900"
              }`}
            >
              <FontAwesomeIcon icon={faBan} /> Từ khóa cấm
            </button>
          </div>

          <div className="bg-slate-50/70 rounded-xl p-4 sm:p-5 border border-slate-200/70 min-h-[380px]">
            {tab === 1 ? (
              <div key="tab1" className="animate-[fadeIn_0.25s_ease]">
                <ForbiddenWordsManage />
              </div>
            ) : (
              <div key="tab0" className="animate-[fadeIn_0.25s_ease] space-y-3">
                <Pagination
                  url={`${BACKEND_BASE_URL}/api/admin/users`}
                  attachToken
                  render={(u) => <UserAdminView key={u.id} user={u} />}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
