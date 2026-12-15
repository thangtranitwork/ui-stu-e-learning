import { BACKEND_BASE_URL } from "../../constant";
import { toast } from "react-toastify";
import Button from "../Button";
import Avatar from "../Avatar";
import { getToken } from "../../App";

export default function UserAdminView({ user }) {
  const availableRoles = ["CONTRIBUTOR", "ADMIN"];
  const userRoles = user?.roles ? user.roles.split(" ") : [];
  const fullName = `${user?.lastname || ""} ${user?.firstname || ""}`.trim() || "Người dùng";
  const isSelf = localStorage.getItem("userId") === String(user?.id);

  const handleRoleChange = async (e, role) => {
    const isChecked = e.target.checked;
    const url = `${BACKEND_BASE_URL}/api/admin/users/${isChecked ? "grant" : "revoke"}`;
    try {
      const response = await fetch(`${url}?id=${user?.id}&role=${role}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
      });
      const data = await response.json();
      if (data.code === 200) {
        toast.success(`Đã ${isChecked ? "cấp" : "gỡ"} quyền ${role} cho ${fullName}`);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-blue-200 hover:shadow-xs transition-all">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <Avatar src={user?.avatar} name={fullName} sizeClass="w-10 h-10" textSizeClass="text-sm" />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-bold text-slate-900 truncate">{fullName}</p>
            {isSelf && (
              <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                Bạn
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 truncate">{user?.email || "Tài khoản thành viên"}</p>
        </div>
      </div>

      <div className="flex items-center flex-wrap gap-3">
        {availableRoles.map((role, index) => (
          <label
            key={index}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors"
          >
            <input
              type="checkbox"
              defaultChecked={userRoles.includes(role)}
              onChange={(e) => handleRoleChange(e, role)}
              className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
            />
            {role}
          </label>
        ))}
        <Button danger small>
          Xoá
        </Button>
      </div>
    </div>
  );
}
