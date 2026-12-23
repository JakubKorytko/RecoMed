import { Platform, StyleSheet } from 'react-native';
import type { CursorValue } from 'react-native';

const webGrabCursor =
  Platform.OS === 'web'
    ? // grab is a valid value for web
      ({ cursor: 'grab' } as unknown as { cursor: CursorValue })
    : null;

const SCROLLBAR_WIDTH = 4;
const SCROLLBAR_EDGE_INSET = 4;
const MIN_THUMB_SIZE = 28;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    minHeight: 0,
    position: 'relative',
  },
  rootInset: {
    position: 'relative',
    minHeight: 0,
    flexShrink: 1,
  },
  scrollView: {
    flex: 1,
    minHeight: 0,
  },
  scrollbarVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: SCROLLBAR_EDGE_INSET,
    width: SCROLLBAR_WIDTH,
    borderRadius: SCROLLBAR_WIDTH / 2,
    overflow: 'hidden',
  },
  thumbVertical: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderRadius: SCROLLBAR_WIDTH / 2,
  },
  thumbHitVertical: {
    minHeight: MIN_THUMB_SIZE,
    ...webGrabCursor,
  },
  scrollbarHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: SCROLLBAR_EDGE_INSET,
    height: SCROLLBAR_WIDTH,
    borderRadius: SCROLLBAR_WIDTH / 2,
    overflow: 'hidden',
  },
  thumbHorizontal: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    borderRadius: SCROLLBAR_WIDTH / 2,
  },
  thumbHitHorizontal: {
    minWidth: MIN_THUMB_SIZE,
    ...webGrabCursor,
  },
  trackHit: {
    ...StyleSheet.absoluteFill,
    ...webGrabCursor,
  },
});

export { MIN_THUMB_SIZE, SCROLLBAR_EDGE_INSET, SCROLLBAR_WIDTH, styles };
