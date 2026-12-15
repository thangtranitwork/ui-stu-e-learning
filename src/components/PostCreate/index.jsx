import { memo, useState } from "react";
import Input from "../Input";
import RichTextEditor from "../RichTextEditor";
import Button from "../Button";
import Tag from "../Tag";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { toast } from "react-toastify";
import { apiFetch } from "../../api/client";
import { getToken } from "../../App";

function stripHtml(html) {
  return (html || "").replace(/<[^>]*>/g, "").trim();
}

function PostCreate({ onClose }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState([]);
  const [tag, setTag] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleAddTag = () => {
    const trimmed = tag.trim();
    if (!trimmed) {
      toast.error("Thẻ trống!");
      return;
    }
    if (tags.some((t) => t.name.toLowerCase() === trimmed.toLowerCase())) {
      toast.info("Thẻ này đã được thêm");
      return;
    }
    setTags([...tags, { name: trimmed }]);
    setTag("");
  };

  const handleRemoveTag = (i) => setTags(tags.filter((_, idx) => idx !== i));

  const handlePost = async () => {
    if (!getToken()) {
      toast.error("Vui lòng đăng nhập để đăng bài!");
      return;
    }

    const trimmedTitle = title.trim();
    const plainContent = stripHtml(content);

    if (trimmedTitle.length < 5 || trimmedTitle.length > 255) {
      toast.error("Tiêu đề phải có độ dài từ 5–255 ký tự!");
      return;
    }
    if (plainContent.length < 50) {
      toast.error(`Nội dung bài viết phải có ít nhất 50 ký tự (hiện tại: ${plainContent.length})!`);
      return;
    }

    const finalTags = [...tags];
    if (tag.trim() && !finalTags.some((t) => t.name.toLowerCase() === tag.trim().toLowerCase())) {
      finalTags.push({ name: tag.trim() });
    }
    if (finalTags.length === 0) {
      toast.error("Bài viết phải có ít nhất 1 thẻ!");
      return;
    }

    setSubmitting(true);
    try {
      const data = await apiFetch(
        "/api/posts/new",
        {
          method: "POST",
          body: JSON.stringify({
            title: trimmedTitle,
            content,
            tags: finalTags.map((t) => t.name),
          }),
        },
        { auth: true }
      );
      if (data.code === 200) {
        toast.success("Đăng bài thành công!");
        onClose?.();
      } else {
        toast.error(data.message || "Không thể đăng bài");
      }
    } catch (err) {
      toast.error("Có lỗi xảy ra khi đăng bài!");
    } finally {
      setSubmitting(false);
    }
  };

  const plainLen = stripHtml(content).length;

  return (
    <div className="space-y-5 pt-1">
      <div>
        <Input
          placeholder="Tiêu đề bài viết (5–255 ký tự)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div>
        <RichTextEditor
          label={`Nội dung (tối thiểu 50 ký tự — hiện tại: ${plainLen})`}
          value={content}
          inpopup
          onChange={setContent}
        />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAddTag();
        }}
        className="flex gap-2 items-center"
      >
        <div className="flex-1">
          <Input
            placeholder="Thêm thẻ (vd: Java, React)"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            small
          />
        </div>
        <Button outline small type="submit" leftIcon={<FontAwesomeIcon icon={faPlus} />}>
          Thêm
        </Button>
      </form>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((t, i) => (
            <Tag key={i} createMode tag={t} onRemove={() => handleRemoveTag(i)} />
          ))}
        </div>
      )}

      <Button
        primary
        large
        disable={submitting}
        onClick={handlePost}
        className="w-full"
        rightIcon={<FontAwesomeIcon icon={faPaperPlane} />}
      >
        {submitting ? "Đang đăng..." : "Đăng bài"}
      </Button>
    </div>
  );
}

export default memo(PostCreate);
