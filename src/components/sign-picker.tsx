import type { KeyboardEvent } from 'react'
import { zodiacs } from '@/data/zodiac'
import type { ZodiacId } from '@/data/zodiac'
import { guardianThumbnail, guardianNames } from '@/data/guardians'

type PickerProps = {
  onSelect: (id: ZodiacId) => void
  selected: ZodiacId | ''
  label?: string
}

export function SignPicker({ selected, onSelect, label = 'Choose your rasi' }: PickerProps) {
  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    const buttons = Array.from(event.currentTarget.querySelectorAll('button'))
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement)
    const columns = getComputedStyle(event.currentTarget).gridTemplateColumns.split(' ').length
    const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns }
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : current + offsets[event.key]
    if (!Number.isFinite(next)) return
    event.preventDefault()
    buttons[(next + buttons.length) % buttons.length]?.focus()
  }
  return <div role="group" aria-label={label} className="guardian-picker" onKeyDown={keyboard}>
    {zodiacs.map(sign => <button key={sign.id} type="button" className="guardian-tile" aria-pressed={selected === sign.id}
      aria-label={sign.tamilName + ' ' + sign.englishName + ' · ' + guardianNames[sign.id]} onClick={() => onSelect(sign.id)}>
      <img src={guardianThumbnail(sign.id)} alt="" width="100" height="70"/>
      <span lang="ta">{sign.tamilName}</span><small>{sign.englishName}</small>
    </button>)}
  </div>
}
