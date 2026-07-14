import { describe, it, expect } from 'vitest';
import { mapGesture } from './gestureMapping';
import { StabilityBuffer } from './stabilityBuffer';
import { MotionAnalyzer } from './motionAnalyzer';
import { GeometryValidator } from './geometryValidator';
import { gestureConfig } from './gestureConfig';

describe('Gesture Mapping Logic', () => {
  it('maps Closed_Fist to rock', () => {
    expect(mapGesture('Closed_Fist')).toBe('rock');
  });

  it('maps Open_Palm to paper', () => {
    expect(mapGesture('Open_Palm')).toBe('paper');
  });

  it('maps Victory to scissors', () => {
    expect(mapGesture('Victory')).toBe('scissors');
  });

  it('maps unknown label to unknown', () => {
    expect(mapGesture('Some_Invalid_Label')).toBe('unknown');
  });

  it('uses a temporal stability buffer', () => {
    const buffer = new StabilityBuffer(gestureConfig.bufferSize);
    buffer.add('rock');
    buffer.add('rock');
    buffer.add('rock');
    expect(buffer.getStableGesture()).toBe('rock');
  });

  it('supports motion and geometry helpers', () => {
    const analyzer = new MotionAnalyzer();
    const validator = new GeometryValidator();
    expect(analyzer.isSteady()).toBe(true);
    expect(validator.validate()).toBe(true);
  });
});
