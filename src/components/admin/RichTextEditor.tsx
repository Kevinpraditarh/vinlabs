"use client";

import React, { useRef } from "react";
import { Bold, Italic, Heading2, Heading3, List, Quote, Link2, Code } from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  label?: string;
}

export function RichTextEditor({ value, onChange, label }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  const exec = (command: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleLink = () => {
    const url = window.prompt("Enter URL (https://...)");
    if (url && /^https?:\/\//i.test(url)) {
      exec("createLink", url);
    }
  };

  return (
    <div>
      {label && (
        <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#8C9BAA]">
          {label}
        </label>
      )}
      <div className="border border-white/15 bg-[#101216]">
        <div className="flex flex-wrap gap-1 border-b border-white/10 bg-[#1C2229] p-2">
          <button
            type="button"
            onClick={() => exec("bold")}
            title="Bold"
            className="border border-white/10 p-1.5 text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
          >
            <Bold className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => exec("italic")}
            title="Italic"
            className="border border-white/10 p-1.5 text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
          >
            <Italic className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => exec("formatBlock", "h2")}
            title="Heading 2"
            className="border border-white/10 p-1.5 text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
          >
            <Heading2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => exec("formatBlock", "h3")}
            title="Heading 3"
            className="border border-white/10 p-1.5 text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
          >
            <Heading3 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => exec("insertUnorderedList")}
            title="Bullet List"
            className="border border-white/10 p-1.5 text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
          >
            <List className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => exec("formatBlock", "blockquote")}
            title="Blockquote"
            className="border border-white/10 p-1.5 text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
          >
            <Quote className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleLink}
            title="Insert Link"
            className="border border-white/10 p-1.5 text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
          >
            <Link2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => exec("formatBlock", "pre")}
            title="Code Block"
            className="border border-white/10 p-1.5 text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
          >
            <Code className="h-3.5 w-3.5" />
          </button>
        </div>

        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={(e) => onChange(e.currentTarget.innerHTML)}
          dangerouslySetInnerHTML={{ __html: value }}
          className="min-h-[220px] max-h-[420px] overflow-y-auto p-4 text-sm leading-relaxed text-[#F2F3EE] focus:outline-none [&_blockquote]:my-3 [&_blockquote]:border-l-2 [&_blockquote]:border-[#D7FF64] [&_blockquote]:pl-4 [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:font-editorial [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mt-3 [&_h3]:mb-1.5 [&_h3]:font-semibold [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-5"
        />
      </div>
    </div>
  );
}
