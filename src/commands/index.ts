import { Command } from '../types';
import { playerSearchCommand } from './playerSearch';
import { packSimulatorCommand } from './packSimulator';
import { squadBuilderCommand } from './squadBuilder';
import { marketTrackerCommand } from './marketTracker';
import { sbcHelperCommand } from './sbcHelper';
import { comparePlayerCommand } from './comparePlayer';
import { helpCommand } from './help';

export const commands: Command[] = [
  playerSearchCommand,
  comparePlayerCommand,
  packSimulatorCommand,
  marketTrackerCommand,
  squadBuilderCommand,
  sbcHelperCommand,
  helpCommand
];
