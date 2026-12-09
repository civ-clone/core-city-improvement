import CityImprovement from '../CityImprovement';
import Destroyed from '../Rules/Destroyed';
import Effect from '@civ-clone/core-rule/Effect';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import { expect } from 'chai';
import setUpCity from '@civ-clone/core-city/tests/lib/setUpCity';

describe('CityImprovement', (): void => {
  it('should process `Destroyed` once, when it is first destroyed (civ-clone/web-renderer#460)', async (): Promise<void> => {
    const ruleRegistry = new RuleRegistry(),
      city = await setUpCity('city', ruleRegistry),
      destroyed: [CityImprovement, boolean][] = [];

    ruleRegistry.register(
      new Destroyed(
        new Effect((improvement: CityImprovement): void => {
          destroyed.push([improvement, improvement.destroyed()]);
        })
      )
    );

    const improvement = new CityImprovement(city, ruleRegistry);

    expect(destroyed).to.deep.equal([]);

    improvement.destroy();

    // Already destroyed when the rules run.
    expect(destroyed).to.deep.equal([[improvement, true]]);

    improvement.destroy();

    expect(destroyed).to.deep.equal([[improvement, true]]);
  });
});
