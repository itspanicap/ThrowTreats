// Platform-neutral state machine. A slow host must not hold up the first frame.
export function lifecycle() {
  let adapter,
    firstFrame = false,
    input = false,
    active = false,
    ready = false,
    blurred = false,
    paused = false
  function sync() {
    if (!adapter || !firstFrame) return
    if (!ready) {
      ready = true
      adapter.ready()
    }
    const run = input && !blurred && !paused
    if (run === active) return
    active = run
    if (run) adapter.start()
    else adapter.stop()
  }
  return {
    attach(a) {
      adapter = a
      sync()
    },
    ready() {
      firstFrame = true
      sync()
    },
    playing() {
      if (!input) {
        input = true
        sync()
      }
    },
    focus(focused) {
      blurred = !focused
      sync()
    },
    pause(value) {
      paused = value
      sync()
    },
    get suspended() {
      return paused || blurred
    },
  }
}

function load(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = url
    script.onload = resolve
    script.onerror = () => reject(new Error('SDK unavailable: ' + url))
    document.head.append(script)
  })
}

async function crazy() {
  await load('https://sdk.crazygames.com/crazygames-sdk-v3.js')
  const sdk = window.CrazyGames.SDK
  await sdk.init()
  return { ready() {}, start: () => sdk.game.gameplayStart(), stop: () => sdk.game.gameplayStop() }
}
async function playgama(state) {
  await load('./playgama-bridge.js')
  const bridge = window.bridge
  await bridge.initialize()
  const { platform, PLATFORM_MESSAGE: msg } = bridge
  const onPause = () => state.pause(platform.isPaused)
  platform.on(bridge.EVENT_NAME.PAUSE_STATE_CHANGED, onPause)
  onPause()
  const send = (event) => platform.sendMessage(event).catch(console.warn)
  return {
    ready: () => send(msg.GAME_READY),
    start: () => send(msg.GAMEPLAY_STARTED),
    stop: () => send(msg.GAMEPLAY_STOPPED),
  }
}
export function platform() {
  const state = lifecycle()
  addEventListener('blur', () => state.focus(false))
  addEventListener('focus', () => state.focus(!document.hidden))
  addEventListener('pagehide', () => state.focus(false))
  addEventListener('pageshow', () => state.focus(!document.hidden))
  document.addEventListener('visibilitychange', () => state.focus(!document.hidden))
  if (import.meta.env.MODE === 'crazygames') crazy().then(state.attach).catch(console.warn)
  if (import.meta.env.MODE === 'playgama') playgama(state).then(state.attach).catch(console.warn)
  return state
}
