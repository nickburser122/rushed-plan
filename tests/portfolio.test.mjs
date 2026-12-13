import test from 'node:test';
import {Engine} from './helpers.mjs';
import {runPortfolio} from './portfolio.mjs';

test('weekly pins, member limits and flexible coverage',()=>runPortfolio(Engine));
