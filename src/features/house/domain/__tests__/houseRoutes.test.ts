import { HOUSE_ROUTES, SETUP_STEP_COUNT, setupStepLabel } from '../houseRoutes';

describe('setting up a house', () => {
  it('has two steps, the invite and then the regulars', () => {
    expect(SETUP_STEP_COUNT).toBe(2);
    expect(setupStepLabel(1)).toBe('Step 1 of 2');
    expect(HOUSE_ROUTES.invite).toBe('/invite');
    expect(HOUSE_ROUTES.pickStaples).toBe('/pick');
  });

  it('opens the kitchen to change the regulars later', () => {
    expect(HOUSE_ROUTES.editStaples).toBe('/kitchen');
  });
});
