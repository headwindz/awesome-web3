export function lessonHref(id: string) {
  return id === 'wallet-lesson' ? '#wallet-lesson/1' : `#lesson/${id}`
}
export function parseLessonHash(hash: string, lessonById: Record<string, unknown>) {
  if (/^#wallet-lesson(?:\/[1-8])?$/.test(hash)) return 'wallet-lesson'
  const id = hash.match(/^#lesson\/([a-z0-9-]+)$/)?.[1]
  return id && Object.hasOwn(lessonById, id) ? id : null
}
