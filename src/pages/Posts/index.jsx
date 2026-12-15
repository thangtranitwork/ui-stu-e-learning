import React, { useEffect, useState } from "react";
import PostSearch from "../../components/PostSearch";
import { BACKEND_BASE_URL } from "../../constant";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { faFire, faMagnifyingGlass, faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Pagination from "../../components/Pagination";
import Popup from "../../components/Popup";
import PostCreate from "../../components/PostCreate";
import SockJS from "sockjs-client";
import { Stomp } from "@stomp/stompjs";
import { toast } from "react-toastify";

export default function Posts() {
  const [hottestPosts, setHottestPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateNewPostPopupOpen, setIsCreateNewPostPopupOpen] = useState(false);
  const [posts, setPosts] = useState([]);
  const [tab, setTab] = useState(0);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    document.title = "Thảo luận";
    const socket = new SockJS(`${BACKEND_BASE_URL}/ws`);
    const client = Stomp.over(socket);
    client.debug = () => {};
    client.connect(
      {},
      () => {
        client.subscribe(`/post`, (p) => {
          setPosts((prev) => [...prev, JSON.parse(p.body)]);
        });
      },
      () => {
        toast.error("Lỗi WebSocket!");
      }
    );
    return () => {
      if (client.connected) client.disconnect();
    };
  }, []);

  useEffect(() => {
    fetch(`${BACKEND_BASE_URL}/api/posts/hottest`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.code === 200) setHottestPosts(data.body);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 py-8">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs">
            {["Mới nhất", ...(userId ? ["Của bạn", "Đã thích"] : [])].map((label, i) => (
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
              placeholder="Tìm bài viết..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              actionIcon={<FontAwesomeIcon icon={faMagnifyingGlass} />}
              className="sm:w-64"
            />
            <Button
              primary
              small
              onClick={() => setIsCreateNewPostPopupOpen(true)}
              leftIcon={<FontAwesomeIcon icon={faPenToSquare} />}
            >
              Đăng bài
            </Button>
          </div>
        </div>

        <Popup
          isOpen={isCreateNewPostPopupOpen}
          title="Đăng bài thảo luận"
          size="lg"
          onClose={() => setIsCreateNewPostPopupOpen(false)}
        >
          <PostCreate onClose={() => setIsCreateNewPostPopupOpen(false)} />
        </Popup>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 lg:order-2">
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs sticky top-20">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-200/70 flex items-center justify-center text-orange-600 text-sm">
                  <FontAwesomeIcon icon={faFire} />
                </div>
                <h2 className="text-lg font-bold text-slate-900">Nổi bật nhất</h2>
              </div>
              <div className="space-y-3.5">
                {hottestPosts.map((post) => (
                  <PostSearch hot post={post} key={post.id} />
                ))}
              </div>
            </section>
          </div>
          <div className="lg:col-span-8 lg:order-1">
            <section className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-xs">
              <h2 className="text-xl font-bold text-slate-900 mb-5">
                {tab === 0 ? "Bài viết mới nhất" : tab === 1 ? "Bài viết đã đăng" : "Bài viết đã thích"}
              </h2>
              <div className="space-y-3.5">
                {posts?.map((post) => (
                  <PostSearch post={post} key={post.id} />
                ))}
                {tab === 0 && (
                  <Pagination
                    searchQuery={`name=${searchQuery}`}
                    render={(post) => <PostSearch post={post} key={post.id} />}
                    url={`${BACKEND_BASE_URL}/api/posts/search`}
                  />
                )}
                {tab === 1 && (
                  <Pagination
                    render={(post) => <PostSearch post={post} key={post.id} />}
                    url={`${BACKEND_BASE_URL}/api/posts/created`}
                    attachToken
                  />
                )}
                {tab === 2 && (
                  <Pagination
                    render={(post) => <PostSearch post={post} key={post.id} />}
                    url={`${BACKEND_BASE_URL}/api/posts/liked`}
                    attachToken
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
