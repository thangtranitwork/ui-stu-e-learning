import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faGithub } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faGraduationCap } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white mt-16">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-sm">
              <FontAwesomeIcon icon={faGraduationCap} />
            </div>
            <span className="font-bold text-slate-900 text-base">STU E-Learning</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            Nền tảng học tập trực tuyến xây dựng với ReactJS, Spring Boot và MySQL.
          </p>
          <div className="flex items-center gap-2.5 mt-4">
            <a
              href="https://www.facebook.com/thangtran0111"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-all"
            >
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a
              href="mailto:thangtran.it.work@gmail.com"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all"
            >
              <FontAwesomeIcon icon={faEnvelope} />
            </a>
            <a
              href="https://github.com/thangtranitwork"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-all"
            >
              <FontAwesomeIcon icon={faGithub} />
            </a>
          </div>
        </div>
        {[
          {
            title: "Chăm sóc KH",
            links: ["Hướng dẫn thanh toán", "Điều kiện giao dịch", "Chính sách bảo mật"],
          },
          {
            title: "Tính năng",
            links: ["Khoá học", "Trắc nghiệm", "Thảo luận", "Trò chuyện"],
          },
          { title: "Thông tin", links: ["Về chúng tôi", "Điều khoản sử dụng"] },
          { title: "Trợ giúp", links: ["Trung tâm hỗ trợ", "Liên hệ"] },
        ].map((col, i) => (
          <div key={i}>
            <h4 className="text-sm font-bold text-slate-900 mb-3">{col.title}</h4>
            <div className="flex flex-col gap-2">
              {col.links.map((link, j) => (
                <a
                  key={j}
                  href="#top"
                  className="text-sm text-slate-500 hover:text-blue-600 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-100 py-5 text-center text-xs text-slate-400">
        © 2026 STU E-Learning. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
