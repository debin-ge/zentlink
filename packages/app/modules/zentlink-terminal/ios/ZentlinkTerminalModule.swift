import ExpoModulesCore

public class ZentlinkTerminalModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ZentlinkTerminal")

    View(ZentlinkTerminalView.self) {
      Events("onCellMetrics")

      Prop("frame") { (view: ZentlinkTerminalView, frame: TerminalFrameRecord) in view.setFrame(frame) }
      Prop("theme") { (view: ZentlinkTerminalView, theme: TerminalThemeRecord) in view.setTheme(theme) }
      Prop("fontFamily") { (view: ZentlinkTerminalView, family: String) in view.setFontFamily(family) }
      Prop("fontSize") { (view: ZentlinkTerminalView, size: Double) in view.setFontSize(size) }
      Prop("customGlyphs") { (view: ZentlinkTerminalView, glyphs: [TerminalCustomGlyphRecord]) in
        view.setCustomGlyphs(glyphs)
      }

      OnViewDidUpdateProps { (view: ZentlinkTerminalView) in view.commit() }
    }
  }
}
