import React from 'react';
import { View } from 'react-native';
import styles from './styles';
import type { EcgLineProps, EcgPoint } from './types';

const WIDTH = 260;
const HEIGHT = 80;
const MID = HEIGHT / 2;
const THICKNESS = 3;
// A heartbeat that ends in a flat line.
const BEAT: EcgPoint[] = [
  [0, MID],
  [64, MID],
  [78, MID - 8],
  [88, MID + 4],
  [100, MID - 34],
  [114, MID + 30],
  [124, MID],
  [136, MID],
];
const FLAT_FROM = 136;

const getSegments = (points: EcgPoint[]) =>
  points.slice(1).map(([x2, y2], i) => {
    const [x1, y1] = points[i];
    const length = Math.hypot(x2 - x1, y2 - y1);
    const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    return {
      key: `${x1}-${y1}`,
      left: (x1 + x2) / 2 - length / 2,
      top: (y1 + y2) / 2 - THICKNESS / 2,
      length,
      angle,
    };
  });

/** Decorative heartbeat that flatlines, drawn from rotated bars so no SVG dependency is needed. */
function EcgLine({ color, mutedColor }: EcgLineProps) {
  return (
    <View style={[styles.box, { width: WIDTH, height: HEIGHT }]}>
      {getSegments(BEAT).map((segment) => (
        <View
          key={segment.key}
          style={[
            styles.bar,
            {
              left: segment.left,
              top: segment.top,
              width: segment.length,
              height: THICKNESS,
              backgroundColor: color,
              transform: [{ rotate: `${segment.angle}deg` }],
            },
          ]}
        />
      ))}
      <View
        style={[
          styles.bar,
          {
            left: FLAT_FROM,
            top: MID - THICKNESS / 2,
            width: WIDTH - FLAT_FROM,
            height: THICKNESS,
            backgroundColor: mutedColor,
          },
        ]}
      />
    </View>
  );
}

export default EcgLine;
