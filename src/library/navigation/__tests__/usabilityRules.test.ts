import { existsSync, readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';

const PROJECT_ROOT = join(__dirname, '..', '..', '..', '..');
const APP = join(PROJECT_ROOT, 'app');
const FEATURES = join(PROJECT_ROOT, 'src', 'features');

const PAGES_WITH_TABS = [
  '(tabs)/home/index.tsx',
  '(tabs)/home/settings.tsx',
  '(tabs)/list/index.tsx',
  '(tabs)/list/edit-kitchen.tsx',
  '(tabs)/notes.tsx',
  '(tabs)/money/index.tsx',
  '(tabs)/money/month.tsx',
];
const PAGES_WITHOUT_TABS_BY_DESIGN = ['_layout.tsx', 'add.tsx', 'shop.tsx'];

function filesIn(folder: string): string[] {
  return readdirSync(folder).flatMap(name => {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) return name === '__tests__' ? [] : filesIn(path);
    return name.endsWith('.tsx') ? [path] : [];
  });
}

function buttonsIn(block: string): string[] {
  return block.match(/<NestledButton[\s\S]*?\/>/g) ?? [];
}

function isMainLooking(button: string): boolean {
  const variant = /variant="(\w+)"/.exec(button)?.[1] ?? 'solid';
  return ['solid', 'attention', 'light'].includes(variant);
}

function footersOf(source: string): string[] {
  const opening = 'mainButton={';
  const footers: string[] = [];
  let from = source.indexOf(opening);
  while (from !== -1) {
    let depth = 0;
    let at = from + opening.length - 1;
    do {
      if (source[at] === '{') depth += 1;
      if (source[at] === '}') depth -= 1;
      at += 1;
    } while (depth > 0 && at < source.length);
    footers.push(source.slice(from, at));
    from = source.indexOf(opening, at);
  }
  return footers;
}

function boxesOf(source: string): string[] {
  return source.match(/<MessageBox[\s\S]*?<\/MessageBox>/g) ?? [];
}

describe('tabs show on every page', () => {
  it('keeps every page of the house inside the tab layout', () => {
    PAGES_WITH_TABS.forEach(page => expect(existsSync(join(APP, page))).toBe(true));
  });

  it('gives each tab with inner pages its own stack, so the bar stays', () => {
    ['home', 'list', 'money'].forEach(tab => {
      const layout = readFileSync(join(APP, '(tabs)', tab, '_layout.tsx'), 'utf8');
      expect(layout).toContain('TabStackLayout');
    });
  });

  it('leaves only the shop and the add page outside the tabs', () => {
    expect(readdirSync(join(APP, '(house)')).sort()).toEqual(PAGES_WITHOUT_TABS_BY_DESIGN);
  });
});

describe('one main button', () => {
  const screens = filesIn(FEATURES).map(path => ({ path, source: readFileSync(path, 'utf8') }));

  it('has at most one at the bottom of any page or sheet', () => {
    const offenders = screens.filter(({ source }) =>
      footersOf(source).some(footer => buttonsIn(footer).filter(isMainLooking).length > 1),
    );

    expect(offenders.map(({ path }) => path.replace(PROJECT_ROOT, ''))).toEqual([]);
  });

  it('has at most one more inside a box that asks something', () => {
    const offenders = screens.filter(({ source }) =>
      boxesOf(source).some(box => buttonsIn(box).filter(isMainLooking).length > 1),
    );

    expect(offenders.map(({ path }) => path.replace(PROJECT_ROOT, ''))).toEqual([]);
  });
});
