import { requireNativeView } from "expo";
import { useCallback, useMemo } from "react";
import type { StyleProp, ViewStyle } from "react-native";

import type {
  ZentlinkTerminalCellMetrics,
  ZentlinkTerminalFrame,
  ZentlinkTerminalTheme,
} from "./contract";
import { encodeTerminalCustomGlyphs, type ZentlinkTerminalCustomGlyph } from "./custom-glyphs";
import { encodeTerminalFrame, type NativeZentlinkTerminalFrame } from "./frame-encoding";

export * from "./contract";

export interface ZentlinkTerminalViewProps {
  frame: ZentlinkTerminalFrame;
  theme: ZentlinkTerminalTheme;
  fontFamily: string;
  /** Font size in points after the system font scale is applied. */
  fontSize: number;
  onCellMetrics?: (metrics: ZentlinkTerminalCellMetrics) => void;
  style?: StyleProp<ViewStyle>;
}

interface NativeZentlinkTerminalViewProps extends Omit<
  ZentlinkTerminalViewProps,
  "frame" | "onCellMetrics"
> {
  frame: NativeZentlinkTerminalFrame;
  customGlyphs: ZentlinkTerminalCustomGlyph[];
  onCellMetrics?: (event: { nativeEvent: ZentlinkTerminalCellMetrics }) => void;
}

const NativeZentlinkTerminalView =
  requireNativeView<NativeZentlinkTerminalViewProps>("ZentlinkTerminal");
const CUSTOM_GLYPHS = encodeTerminalCustomGlyphs();

export function ZentlinkTerminalView({
  frame,
  onCellMetrics,
  ...props
}: ZentlinkTerminalViewProps) {
  const nativeFrame = useMemo(() => encodeTerminalFrame(frame), [frame]);
  const handleCellMetrics = useCallback(
    (event: { nativeEvent: ZentlinkTerminalCellMetrics }) => onCellMetrics?.(event.nativeEvent),
    [onCellMetrics],
  );
  return (
    <NativeZentlinkTerminalView
      {...props}
      frame={nativeFrame}
      customGlyphs={CUSTOM_GLYPHS}
      onCellMetrics={handleCellMetrics}
    />
  );
}
