import React, { useMemo, useRef, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

function compressImage(file, maxWidth = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function RichTextEditor({ label, value = "", onChange, inpopup = false, ...props }) {
  const [isFocused, setIsFocused] = useState(false);
  const quillRef = useRef(null);

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: "1" }, { header: "2" }],
          ["bold", "italic", "underline", "strike", "blockquote", "code-block"],
          [{ align: [] }],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image", "video"],
          ["clean"],
        ],
        handlers: {
          image: () => {
            const input = document.createElement("input");
            input.setAttribute("type", "file");
            input.setAttribute("accept", "image/*");
            input.click();
            input.onchange = async () => {
              const file = input.files?.[0];
              if (!file) return;
              try {
                const compressed = await compressImage(file);
                const editor = quillRef.current?.getEditor();
                if (editor) {
                  const range = editor.getSelection(true);
                  editor.insertEmbed(range ? range.index : 0, "image", compressed);
                }
              } catch (err) {
                console.error("Failed to insert image:", err);
              }
            };
          },
        },
      },
      clipboard: { matchVisual: false },
    }),
    []
  );

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-semibold text-slate-700">
          {label}
        </label>
      )}
      <div
        className={`rounded-xl border bg-white transition-all duration-200 overflow-hidden ${
          isFocused
            ? "border-blue-500 ring-3 ring-blue-500/15"
            : "border-slate-200 hover:border-slate-300"
        } ${inpopup ? "[&_.ql-editor]:max-h-[220px] [&_.ql-editor]:overflow-y-auto" : ""}`}
      >
        <ReactQuill
          ref={quillRef}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          modules={modules}
          formats={formats}
          {...props}
        />
      </div>
    </div>
  );
}

const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "blockquote",
  "code-block",
  "align",
  "list",
  "bullet",
  "link",
  "image",
  "video",
];
