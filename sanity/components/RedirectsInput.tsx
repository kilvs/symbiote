import {DownloadIcon} from '@sanity/icons/Download'
import {UploadIcon} from '@sanity/icons/Upload'
import {Button, Flex, Stack} from '@sanity/ui'
import {useToast} from '@sanity/ui/toast'
import {useRef, type ChangeEvent} from 'react'
import {set, type ArrayOfObjectsInputProps} from 'sanity'

type Redirect = {_key: string; _type?: string; from?: string; to?: string; permanent?: boolean}

// The Redirects list plus Import CSV and Export CSV buttons.
// CSV columns: source, target and an optional status (301 or 302), like Webflow's import file.
// Import merges by source: existing redirects are updated, new ones added, nothing removed.
// (Webflow's import replaces the whole list, which is easy to get wrong.)
export function RedirectsInput(props: ArrayOfObjectsInputProps<Redirect>) {
  const {value = [], onChange, readOnly} = props
  const fileInput = useRef<HTMLInputElement>(null)
  const toast = useToast()

  async function importCsv(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = '' // so the same file can be picked again
    if (!file) return

    const rows = parseCsv(await file.text())
    if (rows[0] && /source|from|old/i.test(rows[0][0])) rows.shift() // header row

    const merged = [...value]
    let added = 0
    let updated = 0
    let skipped = 0
    for (const [source = '', target = '', status = ''] of rows) {
      const from = toPath(source)
      const to = target.trim()
      if (!from || !/^(\/|https?:\/\/)/.test(to)) {
        skipped++
        continue
      }
      const permanent = !/^(302|temporary|false)$/i.test(status.trim())
      const index = merged.findIndex((redirect) => redirect.from === from)
      if (index >= 0) {
        merged[index] = {...merged[index], to, permanent}
        updated++
      } else {
        merged.push({_key: Math.random().toString(36).slice(2, 12), _type: 'redirect', from, to, permanent})
        added++
      }
    }

    onChange(set(merged))
    toast.push({
      status: skipped ? 'warning' : 'success',
      title: `Imported: ${added} added, ${updated} updated${skipped ? `, ${skipped} skipped (check those rows)` : ''}`,
    })
  }

  function exportCsv() {
    const lines = [
      'source,target,status',
      ...value.map((r) => [r.from, r.to, r.permanent === false ? '302' : '301'].map(csvCell).join(',')),
    ]
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([lines.join('\n') + '\n'], {type: 'text/csv'}))
    link.download = 'redirects.csv'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <Stack gap={3}>
      <Flex gap={2}>
        <Button text="Import CSV" icon={UploadIcon} mode="ghost" disabled={readOnly} onClick={() => fileInput.current?.click()} />
        <Button text="Export CSV" icon={DownloadIcon} mode="ghost" disabled={!value.length} onClick={exportCsv} />
        <input ref={fileInput} type="file" accept=".csv,text/csv" hidden onChange={importCsv} />
      </Flex>
      {props.renderDefault(props)}
    </Stack>
  )
}

// "https://old.com/about/" or "/about/" -> "/about". Returns null if it isn't a usable path.
function toPath(source: string) {
  let path = source.trim()
  if (/^https?:\/\//.test(path)) path = new URL(path).pathname
  if (path.length > 1) path = path.replace(/\/+$/, '')
  return path.startsWith('/') && !/\s/.test(path) ? path : null
}

function csvCell(value = '') {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value
}

// Small CSV reader: commas, quoted cells, "" inside quotes, Windows or Mac line endings.
function parseCsv(text: string) {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') cell += text[++i]
      else if (char === '"') quoted = false
      else cell += char
    } else if (char === '"') quoted = true
    else if (char === ',') {
      row.push(cell)
      cell = ''
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && text[i + 1] === '\n') i++
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else cell += char
  }
  row.push(cell)
  rows.push(row)
  return rows.filter((r) => r.some((c) => c.trim()))
}
