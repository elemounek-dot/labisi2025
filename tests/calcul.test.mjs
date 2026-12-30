import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addition } from '../dist/calcul.mjs';

test('Deux entiers positifs', () => assert.equal(addition(2, 3), 5));
test('Somme avec zéro', () => assert.equal(addition(7, 0), 7));
test('Premier entier négatif', () => assert.equal(addition(-4, 0), -4));
