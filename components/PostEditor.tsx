'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import { useState, useTransition } from 'react'

interface PostEditorProps {
  initialTitle?: string
  initialContent?: Record<string, unknown>
  initialPublished?: boolean
  onSave: (formData: FormData) => Promise<{ error?: string } | void>
}

export default function PostEditor({
  initialTitle = '',
  initialContent,
  initialPublished = false,
  onSave,
}: PostEditorProps) {
  const [title, setTitle] = useState(initialTitle)
  const [published, setPublished] = useState(initialPublished)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false }),
      Placeholder.configure({ placeholder: 'Write your post here...' }),
    ],
    content: initialContent ?? {
      type: 'doc',
      content: [{ type: 'paragraph' }],
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm max-w-none focus:outline-none min-h-[300px] p-4',
      },
    },
  })

  function handleSave() {
    if (!editor) return
    setError(null)

    const formData = new FormData()
    formData.set('title', title)
    formData.set('content', JSON.stringify(editor.getJSON()))
    formData.set('published', String(published))

    startTransition(async () => {
      const result = await onSave(formData)
      if (result?.error) setError(result.error)
    })
  }

  function setLink() {
    if (!editor) return
    const url = window.prompt('URL')
    if (url) {
      editor.chain().focus().setLink({ href: url }).run()
    } else {
      editor.chain().focus().unsetLink().run()
    }
  }

  if (!editor) return null

  const ToolbarButton = ({
    onClick,
    active,
    children,
  }: {
    onClick: () => void
    active?: boolean
    children: React.ReactNode
  }) => (
    <button
      type="button"
      onClick={onClick}
      className="px-2 py-1 rounded text-sm font-medium transition-colors"
      style={{
        backgroundColor: active ? 'var(--blue-primary)' : 'transparent',
        color: active ? 'white' : 'var(--dark-navy)',
      }}
    >
      {children}
    </button>
  )

  return (
    <div className="space-y-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Post title"
        className="w-full text-2xl font-bold border-0 border-b border-gray-200 pb-2 focus:outline-none focus:border-b-2"
        style={{ color: 'var(--dark-navy)', borderColor: 'var(--blue-primary)' } as React.CSSProperties}
      />

      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="flex flex-wrap items-center gap-1 p-2 border-b border-gray-200 bg-gray-50">
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBold().run()}
            active={editor.isActive('bold')}
          >
            B
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleItalic().run()}
            active={editor.isActive('italic')}
          >
            I
          </ToolbarButton>
          <span className="w-px h-5 bg-gray-300 mx-1" />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            active={editor.isActive('heading', { level: 2 })}
          >
            H2
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            active={editor.isActive('heading', { level: 3 })}
          >
            H3
          </ToolbarButton>
          <span className="w-px h-5 bg-gray-300 mx-1" />
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            active={editor.isActive('bulletList')}
          >
            • List
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            active={editor.isActive('orderedList')}
          >
            1. List
          </ToolbarButton>
          <ToolbarButton
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            active={editor.isActive('blockquote')}
          >
            &ldquo;Quote
          </ToolbarButton>
          <ToolbarButton onClick={setLink} active={editor.isActive('link')}>
            Link
          </ToolbarButton>
        </div>
        <EditorContent editor={editor} />
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 accent-purple-700"
          />
          <span className="text-sm font-medium" style={{ color: 'var(--gray-text)' }}>
            Publish
          </span>
        </label>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        <button
          type="button"
          onClick={handleSave}
          disabled={isPending || !title.trim()}
          className="px-6 py-2 rounded text-sm font-semibold text-white disabled:opacity-60 transition-opacity"
          style={{ backgroundColor: 'var(--purple-secondary)' }}
        >
          {isPending ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  )
}
