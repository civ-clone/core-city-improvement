"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CityImprovement = void 0;
const Buildable_1 = require("@civ-clone/core-city-build/Buildable");
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Created_1 = require("./Rules/Created");
const Destroyed_1 = require("./Rules/Destroyed");
class CityImprovement extends Buildable_1.Buildable {
    constructor(city, ruleRegistry = RuleRegistry_1.instance) {
        super();
        this._destroyed = false;
        this.addKey('destroyed');
        this._city = city;
        this._ruleRegistry = ruleRegistry;
        this._ruleRegistry.process(Created_1.default, this, city);
    }
    static build(city, ruleRegistry = RuleRegistry_1.instance) {
        return new this(city, ruleRegistry);
    }
    city() {
        return this._city;
    }
    // Processes `Destroyed` the first time only: an improvement already destroyed is not destroyed again.
    destroy() {
        if (this._destroyed) {
            return;
        }
        this._destroyed = true;
        this._ruleRegistry.process(Destroyed_1.default, this);
    }
    destroyed() {
        return this._destroyed;
    }
}
exports.CityImprovement = CityImprovement;
CityImprovement.transient = ['_ruleRegistry'];
exports.default = CityImprovement;
//# sourceMappingURL=CityImprovement.js.map