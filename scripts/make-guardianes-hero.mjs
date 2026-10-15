// Generates the Guardianes del Golfo card hero: the film's aerial gray-whale
// still with the site's hand-lettered wordmark set in the open water like a
// title card. Rendered at 1600×1000 to exactly fill the card grid's 16:10
// frame with no object-cover cropping.
//
// Self-contained: fetches the still from guardianesdelgolfo.mx and lifts the
// wordmark SVG out of the homepage's <h1> (matched by its viewBox).
import sharp from 'sharp'

const SITE = 'https://guardianesdelgolfo.mx'
const OUT = 'public/portfolio/guardianes-del-golfo.jpg'

const W = 1600
const H = 1000
const INK = '#2c2627' // the site's --color-ink, used for its wordmark shadow

// The still is 16:9 (1644×925); filling 16:10 trims ~177px of width. Take it
// all from the left so the whale sits left of center and the lower-right
// water stays open for the wordmark.
const CROP_FROM_LEFT = 1

const MARK_W = 800
const MARK_RIGHT = 80 // px from the card's right edge
const MARK_BOTTOM = 90 // px from the card's bottom edge

const fetchOk = async (url) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} fetching ${url}`)
  return res
}

const [stillBuf, html] = await Promise.all([
  fetchOk(`${SITE}/images/stills/whale.jpg`).then(async (r) =>
    Buffer.from(await r.arrayBuffer()),
  ),
  fetchOk(`${SITE}/en`).then((r) => r.text()),
])

const svgMatch = html.match(
  /<svg[^>]*viewBox="0 0 1813\.14 492\.28"[\s\S]*?<\/svg>/,
)
if (!svgMatch) throw new Error('Wordmark SVG not found in homepage HTML')
const wordmarkSvg = svgMatch[0].replace(/ class="[^"]*"/g, '')

const renderMark = (fill) =>
  sharp(
    Buffer.from(
      wordmarkSvg
        .replace(
          '<svg',
          `<svg xmlns="http://www.w3.org/2000/svg" width="${MARK_W}"`,
        )
        .replace('fill="currentColor"', `fill="${fill}"`),
    ),
  )
    .png()
    .toBuffer({ resolveWithObject: true })

const mark = await renderMark('#fff')
const markLeft = W - MARK_RIGHT - mark.info.width
const markTop = H - MARK_BOTTOM - mark.info.height

// Mirror the site's hero treatment (drop-shadow 0 2px 12px ink/50%), scaled
// up to this render size. Padded so the blur isn't clipped at the edges.
const PAD = 40
const shadowSrc = await renderMark(INK)
const shadow = await sharp(shadowSrc.data)
  .extend({
    top: PAD,
    bottom: PAD,
    left: PAD,
    right: PAD,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .blur(10)
  .composite([
    {
      input: Buffer.from([255, 255, 255, 128]),
      raw: { width: 1, height: 1, channels: 4 },
      tile: true,
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer()

const { width: srcW, height: srcH } = await sharp(stillBuf).metadata()
const scaledW = Math.round((srcW * H) / srcH)
const background = await sharp(stillBuf)
  .resize({ height: H })
  .extract({
    left: Math.round((scaledW - W) * CROP_FROM_LEFT),
    top: 0,
    width: W,
    height: H,
  })
  .toBuffer()

await sharp(background)
  .composite([
    { input: shadow, left: markLeft - PAD, top: markTop - PAD + 3 },
    { input: mark.data, left: markLeft, top: markTop },
  ])
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(OUT)

console.log(`Wrote ${OUT}`)
