package sh.zentlink.terminal

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class ZentlinkTerminalModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ZentlinkTerminal")

    View(ZentlinkTerminalView::class) {
      Events("onCellMetrics")

      Prop("frame") { view: ZentlinkTerminalView, frame: TerminalFrameRecord -> view.setFrame(frame) }
      Prop("theme") { view: ZentlinkTerminalView, theme: TerminalThemeRecord -> view.setTheme(theme) }
      Prop("fontFamily") { view: ZentlinkTerminalView, family: String -> view.setFontFamily(family) }
      Prop("fontSize") { view: ZentlinkTerminalView, size: Double -> view.setFontSize(size) }
      Prop("customGlyphs") { view: ZentlinkTerminalView, glyphs: List<TerminalCustomGlyphRecord> ->
        view.setCustomGlyphs(glyphs)
      }

      OnViewDidUpdateProps { view: ZentlinkTerminalView -> view.commit() }
    }
  }
}
