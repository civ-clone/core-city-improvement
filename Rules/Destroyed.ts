import CityImprovement from '../CityImprovement';
import { IRuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Rule from '@civ-clone/core-rule/Rule';

// An improvement destroyed: sold, sabotaged, lost with its city, replaced or gone obsolete (civ-clone/web-renderer#460).
//  Processed once, the first time `destroy()` is called.
export class Destroyed extends Rule<[CityImprovement], void> {}

export default Destroyed;

export interface IDestroyedRegistry
  extends IRuleRegistry<Destroyed, [CityImprovement], void> {}
