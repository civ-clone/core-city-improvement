import CityImprovement from '../CityImprovement';
import { IRuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Rule from '@civ-clone/core-rule/Rule';
export declare class Destroyed extends Rule<[CityImprovement], void> {}
export default Destroyed;
export interface IDestroyedRegistry
  extends IRuleRegistry<Destroyed, [CityImprovement], void> {}
