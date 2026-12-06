const sheet = new URL('./claw.webp', import.meta.url)
const timing = new URL('./frames.json', import.meta.url)
let assets

function loadTake() {
  if (!assets) {
    const image = new Image()
    image.src = sheet.href
    assets = Promise.all([
      image.decode(),
      fetch(timing).then(response => {
        if (!response.ok) throw Error('Pickup timeline unavailable')
        return response.json()
      })
    ]).then(([, take]) => take).catch(error => {
      assets = undefined
      throw error
    })
  }
  return assets
}

export async function pick(element, reverse = false) {
  if (!element?.isConnected || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let take
  try {
    take = await loadTake()
  } catch {
    return
  }
  if (!element.isConnected) return
  const rect = element.getBoundingClientRect()
  const size = Math.min(take.size, innerWidth * .42)
  const ratio = size / take.size
  const claw = document.createElement('div')
  claw.setAttribute('aria-hidden', 'true')
  Object.assign(claw.style, {
    position: 'fixed', pointerEvents: 'none', zIndex: '2147483647',
    width: size + 'px', height: size + 'px',
    left: (Math.min(innerWidth-size/2,Math.max(size/2,rect.left+rect.width/2))-size/2)+'px',
    top: (rect.top+Math.min(42,rect.height*.35)-163*ratio)+'px',
    background: 'url("' + sheet.href + '") 0 0 / '+(size*take.poses.length)+'px '+size+'px no-repeat'
  })
  const layer = element.closest('dialog[open]') || document.body
  layer.append(claw)
  const options = {
    duration: 1000*take.frames.length/take.fps,
    direction: reverse ? 'reverse' : 'normal'
  }
  const clawMotion = claw.animate(take.frames.map(({ pose, y }) => ({
    backgroundPositionX: (-size*pose)+'px', transform:'translateY('+(y*ratio)+'px)',
    easing:'steps(1,end)'
  })), options)
  const cardMotion = element.animate(take.frames.map(({ lift }) => ({
    translate:'0 '+lift*ratio+'px', rotate: (-lift*.033)+'deg',
    easing:'steps(1,end)'
  })), options)
  try {
    await Promise.allSettled([clawMotion.finished,cardMotion.finished])
  } finally {
    claw.remove()
  }
}
