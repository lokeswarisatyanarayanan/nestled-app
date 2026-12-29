import { readFileSync } from 'fs';
import { join } from 'path';

import { colors, surfaceColors } from '../colors';
import { animation, layout } from '../constants';
import { radius } from '../radius';
import { tokens } from '../tokens';
import {
  amountVariantFor,
  isInNoteFont,
  isInTitleFont,
  tapeNoteVariantFor,
  textVariants,
  typography,
  type TextVariantName,
} from '../typography';

const designTokens = JSON.parse(
  readFileSync(join(process.cwd(), 'design', 'system', 'tokens.json'), 'utf8'),
);
delete designTokens.note;

const variantNames = Object.keys(textVariants) as TextVariantName[];
const sizeOf = (variant: TextVariantName) => textVariants[variant].fontSize;
const lineOf = (variant: TextVariantName) => textVariants[variant].lineHeight;

describe('theme tokens', () => {
  it('holds exactly the values in design/system/tokens.json', () => {
    expect(tokens).toEqual(designTokens);
  });

  it('gives the colours their jobs on paper and on the dark shop page', () => {
    const { color } = designTokens;

    expect(surfaceColors.paper).toMatchObject({
      background: color.page,
      text: color.ink,
      muted: color.quietText,
      line: color.line,
      softLine: color.softLine,
      field: color.field,
      card: color.field,
      message: color.message,
      fieldBorder: color.fieldBorder,
      needsYou: color.oxblood,
    });
    expect(surfaceColors.ink).toMatchObject({
      background: color.dark.page,
      text: color.dark.text,
      muted: color.dark.quietText,
      line: color.dark.line,
      field: color.dark.field,
      message: color.dark.message,
      fieldBorder: color.dark.fieldBorder,
      needsYou: color.dark.oxblood,
    });
    expect(colors.meaning.needsYou).toBe(color.oxblood);
    expect(colors.meaning.needsYouSoft).toBe(color.low);
    expect(colors.meaning.fineSoft).toBe(color.card);
    expect(colors.meaning.selectedFill).toBe(color.tabFill);
    expect(colors.behindSheet).toBe(color.behindSheet);
    expect(colors.face.blush.background).toBe(color.maraFace);
    expect(colors.face.ink.background).toBe(color.devFace);
  });

  it('sets every type size from the tokens', () => {
    const { type } = designTokens;

    expect([sizeOf('titleTab'), lineOf('titleTab')]).toEqual([
      type.tabTitle.size,
      type.tabTitle.line,
    ]);
    expect([sizeOf('title'), lineOf('title')]).toEqual([type.pageTitle.size, type.pageTitle.line]);
    expect(sizeOf('wordmark')).toBe(type.welcomeName.size);
    expect(sizeOf('titleTour')).toBe(type.tourTitle.size);
    expect(sizeOf('loaderMessage')).toBe(type.loaderMessage.size);
    expect([sizeOf('titleShop'), lineOf('titleShop')]).toEqual([
      type.shopTitle.size,
      type.shopTitle.line,
    ]);
    expect([sizeOf('titleSheet'), lineOf('titleSheet')]).toEqual([
      type.sheetTitle.size,
      type.sheetTitle.line,
    ]);
    expect([sizeOf('amount'), sizeOf('amountLong')]).toEqual([
      type.amount.size,
      type.amount.longer,
    ]);
    expect([sizeOf('heading'), lineOf('heading')]).toEqual([type.section.size, type.section.line]);
    expect(sizeOf('boxTitle')).toBe(type.boxTitle.size);
    expect(sizeOf('boxText')).toBe(type.boxText.size);
    expect(sizeOf('rowTitleRegular')).toBe(type.row.size);
    expect(sizeOf('rowTitleLarge')).toBe(type.shopRow.size);
    expect(sizeOf('rowTitleDone')).toBe(type.shopRowDone.size);
    expect(sizeOf('caption')).toBe(type.rowSmall.size);
    expect(sizeOf('rowValue')).toBe(type.rowValue.size);
    expect(sizeOf('rowAmount')).toBe(type.rowAmount.size);
    expect(sizeOf('label')).toBe(type.label.size);
    expect(sizeOf('field')).toBe(type.field.size);
    expect(sizeOf('note')).toBe(type.help.size);
    expect(sizeOf('error')).toBe(type.error.size);
    expect(sizeOf('buttonMain')).toBe(type.mainButton.size);
    expect(sizeOf('button')).toBe(type.secondButton.size);
    expect(sizeOf('headerWord')).toBe(type.headerWord.size);
    expect(sizeOf('cancel')).toBe(type.cancel.size);
    expect(sizeOf('chip')).toBe(type.chip.size);
    expect(sizeOf('message')).toBe(type.message.size);
    expect(sizeOf('messageAction')).toBe(type.undo.size);
    expect(sizeOf('tab')).toBe(type.tab.size);
    expect(sizeOf('keypadKey')).toBe(type.keypadKey.size);
    expect(sizeOf('codeStrip')).toBe(type.houseCode.size);
    expect(sizeOf('code')).toBe(type.codeBox.size);
    expect([sizeOf('tapeNote'), lineOf('tapeNote')]).toEqual([
      type.noteOnTape.size,
      type.noteOnTape.line,
    ]);
    expect([sizeOf('tapeNoteLong'), lineOf('tapeNoteLong')]).toEqual(
      type.noteOnTape.after28Letters,
    );
    expect([sizeOf('tapeNoteWriting'), lineOf('tapeNoteWriting')]).toEqual(type.noteOnTape.writing);
    expect([sizeOf('noteOnHome'), lineOf('noteOnHome')]).toEqual([
      type.noteOnHome.size,
      type.noteOnHome.line,
    ]);
  });

  it('gives each of the three fonts one job', () => {
    expect(variantNames.filter(isInTitleFont)).toEqual([
      'wordmark',
      'titleTab',
      'title',
      'titleTour',
      'loaderMessage',
    ]);
    expect(variantNames.filter(isInNoteFont)).toEqual([
      'tapeNote',
      'tapeNoteLong',
      'tapeNoteWriting',
      'noteOnHome',
    ]);

    const sansFonts = Object.values(typography.fonts.primary);
    const others = variantNames.filter(name => !isInTitleFont(name) && !isInNoteFont(name));

    expect(others.every(name => sansFonts.includes(textVariants[name].fontFamily))).toBe(true);
    expect(isInTitleFont('amount')).toBe(false);
    expect(isInTitleFont('keypadDisplay')).toBe(false);
    expect(isInTitleFont('rowAmount')).toBe(false);
  });

  it('picks the amount and note size from the length', () => {
    expect(amountVariantFor('₹1,280')).toBe('amount');
    expect(amountVariantFor('₹12,800')).toBe('amount');
    expect(amountVariantFor('₹1,25,000')).toBe('amountLong');
    expect(tapeNoteVariantFor('Back by 7')).toBe('tapeNote');
    expect(tapeNoteVariantFor('Plumber comes Saturday at ten, be in')).toBe('tapeNoteLong');
  });

  it('keeps every text size at the tab label size or more', () => {
    const tooSmall = variantNames.filter(name => sizeOf(name) < designTokens.type.tab.size);

    expect(tooSmall).toEqual([]);
  });

  it('sets sizes, spaces, corners and timings from the tokens', () => {
    const { size, space, corner, border, motion } = designTokens;

    expect(layout.control).toMatchObject({
      large: size.mainButton,
      medium: size.secondButton,
      boxAction: size.boxButton,
      small: size.wordButton,
      field: size.field,
      openAddField: size.openAddField,
      addKey: size.addKey,
      stepperKey: size.stepperKey,
      chip: size.chip,
      choice: size.choice,
    });
    expect(layout.row).toEqual({
      regular: size.row,
      home: size.homeRow,
      kitchen: size.kitchenRow,
      large: size.shopRow,
      done: size.shopRowDone,
    });
    expect(layout.tick).toMatchObject({ shop: size.shopTick, shopDone: size.shopTickDone });
    expect(layout.levelButton).toEqual({ width: size.level[0], height: size.level[1] });
    expect(layout.switch).toMatchObject({ width: size.switch[0], height: size.switch[1] });
    expect(layout.mainButtonLip).toBe(size.mainButtonLip);
    expect(layout.message.height).toBe(size.message);
    expect(layout.tabBar).toMatchObject({ height: size.tabBar, iconSize: size.tabIcon });
    expect(layout.face).toMatchObject({ row: size.face, header: size.homeFace });
    expect(layout.keypad.key).toBe(size.keypadKey);
    expect(layout.settledCoin).toBe(size.settledCoin);
    expect(layout.spentBar).toBe(size.spentBar);
    expect([layout.tape.width, layout.tape.height]).toEqual(size.tape);
    expect([layout.smallTape.width, layout.smallTape.height]).toEqual(size.smallTape);
    expect(layout.sheet.top).toBe(size.sheetTop);
    expect(layout.touchTarget.minimum).toBe(size.smallestTap);

    expect(layout.screenPadding).toBe(space.screenSides);
    expect(layout.gap).toEqual({
      together: space.together,
      nextToEachOther: space.nextToEachOther,
      differentParts: space.differentParts,
    });
    expect(layout.headerToContent).toBe(space.headerToFirst);
    expect(layout.headerToFirstSection).toBe(space.headerToFirstSection);
    expect(layout.headerToContentWhenRows).toBe(space.headerToRows);
    expect(layout.section).toMatchObject({
      titleToCard: space.sectionToCard,
      cardSides: space.cardSides,
    });
    expect(layout.boxPadding).toBe(space.boxPadding);
    expect(layout.boxTextToButton).toBe(space.boxTextToButton);
    expect(layout.labelToField).toBe(space.labelToField);
    expect(layout.betweenChips).toBe(space.betweenChips);
    expect(layout.betweenButtons).toBe(space.betweenFooterButtons);
    expect(layout.screen.footerBottom).toBe(space.footerBottom);
    expect(layout.screen.footerBottomWithTabs).toBe(space.footerBottomAboveTabs);

    expect(radius).toMatchObject({
      field: corner.default,
      box: corner.default,
      button: corner.default,
      chip: corner.chip,
      sheet: corner.sheet,
      card: corner.card,
    });
    expect(layout.border).toEqual({
      thin: border.field,
      medium: border.typing,
      thick: border.chosen,
      outlineButton: border.outlineButton,
      wrong: border.wrong,
    });
    expect(animation.duration).toMatchObject({
      addFieldToTop: motion.addFieldToTop,
      sheetUp: motion.sheetUp,
      rowPress: motion.rowPress,
      buttonSink: motion.buttonSink,
      tickHold: motion.tickHold,
      numberRoll: motion.numberRoll,
      amountCount: motion.amountCount,
      glow: motion.glow,
      barGrow: motion.barGrow,
      coins: motion.settledCoins.milliseconds,
    });
    expect(animation.tapePress).toEqual(motion.tapePress);
  });
});
