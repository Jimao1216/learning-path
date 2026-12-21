import type { ComponentType } from 'react';
import { ChoiceDrill } from './ChoiceDrill';
import { OwnershipSim } from './OwnershipSim';
import { Troubleshooter } from './Troubleshooter';
import { SignalSim } from './SignalSim';
import { AuctionSim } from './AuctionSim';
import { OptimizeSim } from './OptimizeSim';

export interface WidgetProps<S = any> {
  state: S;
  onChange: (s: S) => void;
  [k: string]: unknown;
}

/** Widget registry: lesson content references widgets by these names. Props come from the lesson file. */
export const widgets: Record<string, ComponentType<any>> = {
  ChoiceDrill,
  OwnershipSim,
  Troubleshooter,
  SignalSim,
  AuctionSim,
  OptimizeSim,
};
