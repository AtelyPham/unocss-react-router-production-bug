import { defineConfig, presetIcons, transformerDirectives } from 'unocss'
import { presetAnimations } from 'unocss-preset-animations'
import { presetWind3 } from 'unocss/preset-wind3'

export default defineConfig({
  transformers: [transformerDirectives()],
  presets: [presetWind3(), presetAnimations(), presetIcons()],
})
