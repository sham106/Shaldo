import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluatePermitPathway } from './permitLogic.ts';

test('recommends Investor Occupation Permit and flags incorporation for new entity', () => {
  const result = evaluatePermitPathway({
    profile: 'investor',
    arrangement: 'new-entity',
    horizon: 'medium-term',
    dependents: 'with-staff',
    readiness: 'ready-to-file',
  });

  assert.equal(result.permitCode, 'OP_INVESTOR');
  assert.equal(result.needsCompanyIncorporation, true);
  assert.equal(result.includesStaffFacilitation, true);
  assert.ok(result.documentChecklist.length >= 4);
});

test('recommends Short-Term Work Permit for short professional deployments', () => {
  const result = evaluatePermitPathway({
    profile: 'professional',
    arrangement: 'existing-employer',
    horizon: 'short-term',
    dependents: 'applicant-only',
    readiness: 'exploratory',
  });

  assert.equal(result.permitCode, 'WORK_PERMIT_SHORT');
  assert.equal(result.needsCompanyIncorporation, false);
});

test('recommends Professional Occupation Permit with dependent coordination when spouse/children join', () => {
  const result = evaluatePermitPathway({
    profile: 'professional',
    arrangement: 'existing-employer',
    horizon: 'medium-term',
    dependents: 'with-dependents',
    readiness: 'ready-to-file',
  });

  assert.equal(result.permitCode, 'OP_PROFESSIONAL');
  assert.equal(result.includesDependentCoordination, true);
});

test('recommends Self-Employed Occupation Permit without corporate incorporation', () => {
  const result = evaluatePermitPathway({
    profile: 'self-employed',
    arrangement: 'solo-or-personal',
    horizon: 'medium-term',
    dependents: 'applicant-only',
    readiness: 'exploratory',
  });

  assert.equal(result.permitCode, 'OP_SELF_EMPLOYED');
  assert.equal(result.needsCompanyIncorporation, false);
});

test('recommends Retired Non-Citizen Residence Permit for retirees', () => {
  const result = evaluatePermitPathway({
    profile: 'retiree',
    arrangement: 'solo-or-personal',
    horizon: 'medium-term',
    dependents: 'with-dependents',
    readiness: 'ready-to-file',
  });

  assert.equal(result.permitCode, 'RP_RETIRED');
  assert.equal(result.includesDependentCoordination, true);
});

test('recommends Permanent Residence eligibility review for long-term transitions', () => {
  const result = evaluatePermitPathway({
    profile: 'investor',
    arrangement: 'existing-employer',
    horizon: 'permanent-upgrade',
    dependents: 'applicant-only',
    readiness: 'ready-to-file',
  });

  assert.equal(result.permitCode, 'PRP_PATHWAY');
});

test('recommends Dependent Residence Permit for family applications even when horizon is permanent', () => {
  const result = evaluatePermitPathway({
    profile: 'family',
    arrangement: 'solo-or-personal',
    horizon: 'permanent-upgrade',
    dependents: 'with-dependents',
    readiness: 'exploratory',
  });

  assert.equal(result.permitCode, 'RP_DEPENDENT');
  assert.equal(result.includesDependentCoordination, true);
});
