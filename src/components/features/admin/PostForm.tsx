"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface PostFormProps {
  onSubmit: (data: { title: string; content: string; published: boolean }) => void;
  initialData?: { title: string; content: string; published: boolean };
}

export function PostForm({ onSubmit, initialData }: PostFormProps) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [published, setPublished] = useState(initialData?.published || false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, content, published });
  };

  return (
    <form onSubmit={handleSubmit} className="well">
      <div style={{ marginBottom: "var(--space-lg)" }}>
        <Input label="Title" id="title" name="title" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Enter post title" />
      </div>
      <div style={{ marginBottom: "var(--space-lg)" }}>
        <label htmlFor="post-content" className="field-label">Content</label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows={10} id="post-content" className="field" placeholder="Write your post content..." />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-xs)", marginBottom: "var(--space-xl)" }}>
        <input type="checkbox" id="published" checked={published} onChange={(e) => setPublished(e.target.checked)} style={{ width: 16, height: 16, accentColor: "var(--color-accent)" }} />
        <label htmlFor="published" className="field-label" style={{ marginBottom: 0 }}>Publish immediately</label>
      </div>
      <Button type="submit">{initialData ? "Update post" : "Create post"}</Button>
    </form>
  );
}

