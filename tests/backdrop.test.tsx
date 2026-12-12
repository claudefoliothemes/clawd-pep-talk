import { expect, test } from 'claude-code/testing'

const BACKDROP = {
  plugin: 'clawd-pep-talk',
  component: 'Backdrop',
  requestId: 'backdrop',
  props: { scene: 'clawd-pep-talk', plugin: 'clawd-pep-talk', glass: { blur: 0, tint: '#17141f', opacity: 0.38 } },
} as const

test('the backdrop draws its scene on desktop and mobile', async $ => {
  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...BACKDROP, surface })

    expect((await ui.find({ type: 'Svg' })) !== undefined).toBe(true)
    await ui.unmount()
  }
})
