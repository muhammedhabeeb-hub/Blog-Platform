'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { slugify } from '@/lib/utils/slugify'

export async function createPost(formData: FormData) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const published = formData.get('published') === 'true'

  if (!title?.trim()) {
    return { error: 'Title is required' }
  }

  const baseSlug = slugify(title)
  let slug = baseSlug
  let attempt = 0

  while (true) {
    const { data: existing } = await supabase
      .from('posts')
      .select('id')
      .eq('slug', slug)
      .maybeSingle()

    if (!existing) break
    attempt++
    slug = `${baseSlug}-${attempt}`
  }

  let parsedContent
  try {
    parsedContent = JSON.parse(content)
  } catch {
    return { error: 'Invalid content' }
  }

  const { error } = await supabase.from('posts').insert({
    author_id: user.id,
    title,
    slug,
    content: parsedContent,
    published,
  })

  if (error) return { error: error.message }

  revalidatePath('/')
  revalidatePath('/dashboard')
  redirect('/dashboard')
}

export async function updatePost(id: string, formData: FormData) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const published = formData.get('published') === 'true'

  if (!title?.trim()) {
    return { error: 'Title is required' }
  }

  let parsedContent
  try {
    parsedContent = JSON.parse(content)
  } catch {
    return { error: 'Invalid content' }
  }

  const { error } = await supabase
    .from('posts')
    .update({ title, content: parsedContent, published, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('author_id', user.id)

  if (error) return { error: error.message }

  revalidatePath('/')
  revalidatePath('/dashboard')
  redirect('/dashboard')
}

export async function deletePost(id: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', id)
    .eq('author_id', user.id)

  if (error) return { error: error.message }

  revalidatePath('/')
  revalidatePath('/dashboard')
}
