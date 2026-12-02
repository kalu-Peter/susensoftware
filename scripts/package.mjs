// Packs the contents of dist/ (including .htaccess files) into deploy/susensoftware.zip
// for upload to IONOS. Run with `npm run deploy`, which builds first.
import { crc32, deflateRawSync } from 'node:zlib'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const root = process.cwd()
const dist = join(root, 'dist')
const outDir = join(root, 'deploy')
const outFile = join(outDir, 'susensoftware.zip')

if (!existsSync(dist)) throw new Error('dist/ not found: run the build first.')
if (!existsSync(join(dist, 'api', 'mail-config.php'))) {
  console.warn('WARNING: dist/api/mail-config.php is missing: the contact form will not send e-mails.')
  console.warn('         Put mail-config.php in public/api/ or one folder above the web root on the server.')
}

const files = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) walk(full)
    else files.push(full)
  }
}
walk(dist)

// DOS date/time for the zip headers.
const d = new Date()
const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)
const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()

const chunks = []
const central = []
let offset = 0

for (const file of files) {
  const name = Buffer.from(relative(dist, file).split(sep).join('/'), 'utf8')
  const data = readFileSync(file)
  const packed = deflateRawSync(data, { level: 9 })
  const crc = crc32(data)

  const local = Buffer.alloc(30)
  local.writeUInt32LE(0x04034b50, 0)
  local.writeUInt16LE(20, 4) // version needed
  local.writeUInt16LE(0x0800, 6) // UTF-8 names
  local.writeUInt16LE(8, 8) // deflate
  local.writeUInt16LE(dosTime, 10)
  local.writeUInt16LE(dosDate, 12)
  local.writeUInt32LE(crc, 14)
  local.writeUInt32LE(packed.length, 18)
  local.writeUInt32LE(data.length, 22)
  local.writeUInt16LE(name.length, 26)
  chunks.push(local, name, packed)

  const entry = Buffer.alloc(46)
  entry.writeUInt32LE(0x02014b50, 0)
  entry.writeUInt16LE(0x0314, 4) // made by: Unix, v2.0
  entry.writeUInt16LE(20, 6)
  entry.writeUInt16LE(0x0800, 8)
  entry.writeUInt16LE(8, 10)
  entry.writeUInt16LE(dosTime, 12)
  entry.writeUInt16LE(dosDate, 14)
  entry.writeUInt32LE(crc, 16)
  entry.writeUInt32LE(packed.length, 20)
  entry.writeUInt32LE(data.length, 24)
  entry.writeUInt16LE(name.length, 28)
  entry.writeUInt32LE((0o100644 << 16) >>> 0, 38) // rw-r--r--
  entry.writeUInt32LE(offset, 42)
  central.push(entry, name)

  offset += local.length + name.length + packed.length
}

const centralSize = central.reduce((n, b) => n + b.length, 0)
const end = Buffer.alloc(22)
end.writeUInt32LE(0x06054b50, 0)
end.writeUInt16LE(files.length, 8)
end.writeUInt16LE(files.length, 10)
end.writeUInt32LE(centralSize, 12)
end.writeUInt32LE(offset, 16)

mkdirSync(outDir, { recursive: true })
writeFileSync(outFile, Buffer.concat([...chunks, ...central, end]))
console.log(`Created ${relative(root, outFile)} with ${files.length} files.`)
console.log('Upload and extract it into the web root of susensoftware.de (see README).')
