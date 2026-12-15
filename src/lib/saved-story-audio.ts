export type StoryAudio = { soundtrack: Blob; filename: string; start: number }

function openSoundtracks(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('rasi-match-story-audio', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('film-soundtracks')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function loadStoryAudio(film: string): Promise<StoryAudio | undefined> {
  const db = await openSoundtracks()
  try {
    return await new Promise((resolve, reject) => {
      const request = db.transaction('film-soundtracks').objectStore('film-soundtracks').get(film)
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  } finally {
    db.close()
  }
}

export async function saveStoryAudio(film: string, audio?: StoryAudio): Promise<void> {
  const db = await openSoundtracks()
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction('film-soundtracks', 'readwrite')
      transaction.oncomplete = () => resolve()
      transaction.onabort = () => reject(transaction.error)
      const store = transaction.objectStore('film-soundtracks')
      if (audio) store.put(audio, film)
      else store.delete(film)
    })
  } finally {
    db.close()
  }
}
