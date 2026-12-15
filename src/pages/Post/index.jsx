import { useNavigate, useParams } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { BACKEND_BASE_URL } from "../../constant";
import UserInfo from "../../components/UserInfo";
import Button from "../../components/Button";
import Input from "../../components/Input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faPaperPlane, faShare, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import TimeDisplay from "../../components/TimeDisplay";
import { getToken } from "../../App";
import { apiFetch } from "../../api/client";
import ViewMore from "../../components/ViewMore";
import SockJS from "sockjs-client";
import { Stomp } from "@stomp/stompjs";
import { toast } from "react-toastify";
import Comment from "../../components/Comment";
import Popup from "../../components/Popup";
import RichContent from "../../components/RichContent";

export default function Post() {
  const { postId } = useParams();
  const [post, setPost] = useState();
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const navigate = useNavigate();

  const setupWebSocket = useCallback((pId) => {
    const socket = new SockJS(`${BACKEND_BASE_URL}/ws`);
    const client = Stomp.over(socket);
    client.debug = () => {};
    client.connect(
      {},
      () => {
        client.subscribe(`/post/${pId}/like`, (l) => {
          setPost((prev) => (prev ? { ...prev, likeCount: JSON.parse(l.body) } : prev));
        });
        client.subscribe(`/post/${pId}/comment`, (c) => {
          const incoming = JSON.parse(c.body);
          setComments((prev) =>
            prev.some((item) => item.id === incoming.id) ? prev : [incoming, ...prev]
          );
        });
      },
      () => {}
    );
    return client;
  }, []);

  useEffect(() => {
    let stompClient = null;
    const fetchPost = async () => {
      try {
        const data = await apiFetch(`/api/posts/${postId}`, { method: "GET" }, { auth: Boolean(getToken()) });
        if (data.code === 200) {
          setPost(data.body);
          stompClient = setupWebSocket(data.body.id);
          document.title = data.body.title;
        } else {
          toast.error(data.message);
        }
      } catch {
        toast.error("Không thể tải bài viết");
      }
    };
    fetchPost();
    return () => {
      if (stompClient?.connected) stompClient.disconnect();
    };
  }, [postId, setupWebSocket]);

  const handleLike = async () => {
    if (!getToken()) {
      toast.error("Vui lòng đăng nhập để thích bài viết!");
      return;
    }
    const path = post?.liked ? `/api/posts/${postId}/unlike` : `/api/posts/${postId}/like`;
    const method = post?.liked ? "DELETE" : "POST";
    const data = await apiFetch(path, { method }, { auth: true });
    if (data.code === 200) {
      setPost((prev) => ({
        ...prev,
        liked: !prev.liked,
        likeCount: Math.max(0, (prev.likeCount || 0) + (prev.liked ? -1 : 1)),
      }));
    } else {
      toast.error(data.message);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!getToken()) {
      toast.error("Vui lòng đăng nhập để gửi bình luận!");
      return;
    }
    if (!comment.trim()) {
      toast.error("Bình luận không được để trống!");
      return;
    }
    try {
      const data = await apiFetch(
        `/api/posts/${postId}/comments/new`,
        {
          method: "POST",
          body: JSON.stringify({ content: comment.trim() }),
        },
        { auth: true }
      );
      if (data.code === 200) {
        setComment("");
        if (data.body?.id) {
          setComments((prev) =>
            prev.some((item) => item.id === data.body.id) ? prev : [data.body, ...prev]
          );
        }
      } else {
        toast.error(data.message || "Không thể gửi bình luận");
      }
    } catch {
      toast.error("Có lỗi xảy ra khi gửi bình luận!");
    }
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: post?.title || "STU E-Learning",
          text: post?.title,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Đã sao chép liên kết bài viết!");
    } catch {
      toast.info(`Liên kết: ${shareUrl}`);
    }
  };

  const handleDelete = async () => {
    const data = await apiFetch(`/api/posts/${postId}/delete`, { method: "DELETE" }, { auth: true });
    if (data.code === 200) {
      toast.success("Đã xóa bài viết");
      navigate("/posts");
    } else {
      toast.error(data.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 py-8">
      <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <UserInfo user={post?.creator} />
            <TimeDisplay time={post?.createdAt} className="text-xs text-slate-500" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {post?.title}
          </h1>
          <RichContent html={post?.content} />

          <div className="flex items-center gap-3 pt-4 border-t border-slate-200/80">
            <button
              type="button"
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer border
                ${
                  post?.liked
                    ? "bg-rose-50 border-rose-200 text-rose-600"
                    : "bg-white border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-200"
                }`}
            >
              <FontAwesomeIcon icon={faHeart} /> {post?.likeCount ?? 0}
            </button>
            <Button
              primary
              small
              type="button"
              onClick={handleShare}
              rightIcon={<FontAwesomeIcon icon={faShare} />}
            >
              Chia sẻ
            </Button>
            {localStorage.getItem("userId") === post?.creator?.id && (
              <Button danger small type="button" onClick={() => setIsPopupOpen(true)}>
                <FontAwesomeIcon icon={faTrashCan} />
              </Button>
            )}
          </div>

          <Popup title="Xác nhận xóa" size="sm" onClose={() => setIsPopupOpen(false)} isOpen={isPopupOpen}>
            <p className="text-slate-600 text-sm mb-5">
              Bạn có chắc muốn xóa bài viết này? Hành động này không thể hoàn tác.
            </p>
            <div className="flex justify-end gap-2.5">
              <Button outline onClick={() => setIsPopupOpen(false)}>
                Hủy
              </Button>
              <Button danger onClick={handleDelete} rightIcon={<FontAwesomeIcon icon={faTrashCan} />}>
                Xóa
              </Button>
            </div>
          </Popup>

          {/* Comment Input */}
          <form onSubmit={handleComment}>
            <Input
              placeholder="Viết bình luận..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              actionIcon={
                <button
                  type="submit"
                  aria-label="Gửi bình luận"
                  className="bg-transparent border-none text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faPaperPlane} />
                </button>
              }
            />
          </form>

          {/* Comments */}
          <div className="space-y-3">
            {comments.map((c) => (
              <Comment key={c.id} comment={c} />
            ))}
            <ViewMore
              url={`${BACKEND_BASE_URL}/api/posts/${postId}/comments`}
              render={(c) => <Comment key={c.id} comment={c} />}
            />
          </div>
        </article>
      </div>
    </div>
  );
}
