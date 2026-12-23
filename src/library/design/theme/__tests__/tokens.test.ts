import { readFileSync } from 'fs';
import { join } from 'path';

import { colors, surfaceColors } from '../colors';
import { layout } from '../constants';
import { radius } from '../radius';
import { tokens } from '../tokens';
import { textVariants } from '../typography';

const designTokens = JSON.parse(
  readFileSync(join(process.cwd(), 'design', 'system', 'tokens.json'), 'utf8'),
);
delete designTokens.note;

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
      field: color.field,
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
      needsYou: color.dark.oxblood,
    });
    expect(colors.meaning.needsYou).toBe(color.oxblood);
    expect(colors.meaning.needsYouSoft).toBe(color.low);
    expect(colors.meaning.fineSoft).toBe(color.card);
    expect(colors.face.blush.background).toBe(color.maraFace);
    expect(colors.face.ink.background).toBe(color.devFace);
  });

  it('sets every type size from the tokens', () => {
    const { type } = designTokens;
    const sizeOf = (variant: keyof typeof textVariants) => textVariants[variant].fontSize;
    const lineOf = (variant: keyof typeof textVariants) => textVariants[variant].lineHeight;

    expect(sizeOf('titleTab')).toBe(type.tabTopLine);
    expect([sizeOf('title'), lineOf('title')]).toEqual(type.innerTitle);
    expect([sizeOf('titleShop'), lineOf('titleShop')]).toEqual(type.shopTitle);
    expect([sizeOf('titleShopDone'), lineOf('titleShopDone')]).toEqual(type.shopDoneTitle);
    expect([sizeOf('statNumber'), sizeOf('boxNumber')]).toEqual(type.number);
    expect(sizeOf('rowTitleLarge')).toBe(type.shopRow);
    expect(sizeOf('rowTitleRegular')).toBe(type.row);
    expect(sizeOf('boxTitle')).toBe(type.boxTitle);
    expect(sizeOf('button')).toBe(type.mainButton);
    expect(sizeOf('buttonMedium')).toBe(type.secondButton);
    expect(sizeOf('label')).toBe(type.label);
    expect(sizeOf('field')).toBe(type.field);
    expect(sizeOf('body')).toBe(type.body);
    expect(sizeOf('caption')).toBe(type.small);
    expect(sizeOf('tab')).toBe(type.tab);
    expect([sizeOf('message'), lineOf('message')]).toEqual(type.message);
    expect(sizeOf('messageAction')).toBe(type.messageUndo);
    expect([sizeOf('tapeNote'), lineOf('tapeNote')]).toEqual(type.noteShort);
    expect([sizeOf('tapeNoteLong'), lineOf('tapeNoteLong')]).toEqual(type.noteLong);
    expect([sizeOf('tapeNoteWriting'), lineOf('tapeNoteWriting')]).toEqual(type.noteWriting);
    expect(sizeOf('codeStrip')).toBe(type.houseCode);
    expect(sizeOf('code')).toBe(type.codeBox);
  });

  it('keeps every text size at 17 or more, except face initials', () => {
    const tooSmall = Object.entries(textVariants)
      .filter(([name]) => !name.startsWith('face'))
      .filter(([, variant]) => variant.fontSize < designTokens.type.tab)
      .map(([name]) => name);

    expect(tooSmall).toEqual([]);
  });

  it('sets sizes, spaces and corners from the tokens', () => {
    const { size, space, radius: corner, message } = designTokens;

    expect(layout.control.large).toBe(size.mainButton);
    expect(layout.control.medium).toBe(size.secondButton);
    expect(layout.control.field).toBe(size.field);
    expect(layout.control.addField).toBe(size.addField);
    expect(layout.message.height).toBe(size.message);
    expect(layout.row.regular).toBe(size.row);
    expect(layout.row.compact).toBe(size.homeRow);
    expect(layout.row.large).toBe(size.shopRow);
    expect(layout.tabBar.height).toBe(size.tabBar);
    expect(layout.touchTarget.minimum).toBe(size.smallestTap);
    expect(layout.screenPadding).toBe(space.screenSides);
    expect(layout.gap).toEqual({
      together: space.together,
      nextToEachOther: space.nextToEachOther,
      differentParts: space.differentParts,
    });
    expect(layout.headerToContent).toBe(space.headerToContent);
    expect(layout.headerToContentWhenRows).toBe(space.headerToContentWhenRows);
    expect(layout.notesTabTop).toBe(space.notesTabTop);
    expect(layout.titleToSubtitle).toBe(space.titleToSubtitle);
    expect(layout.backToTitle).toBe(space.backToTitleSideBySide);
    expect(layout.fieldToHint).toBe(space.fieldToHint);
    expect(layout.authorLineToTape).toBe(space.authorLineToTape);
    expect(layout.redUnderTape).toBe(space.redUnderTape);
    expect(layout.screen.footerTop).toBe(space.footerTop);
    expect(layout.screen.footerBottomWithTabs).toBe(space.footerBottomWithTabs);
    expect(layout.header.back).toBe(size.back);
    expect(layout.header.backIcon).toBe(size.backIcon);
    expect(layout.header.backLine).toBe(size.backLine);
    expect(layout.header.homeButton).toBe(size.homeTopButtons);
    expect(layout.contentBottom).toBe(space.contentBottom);
    expect(layout.scrollFade).toBe(space.scrollFade);
    expect(layout.betweenButtons).toBe(space.betweenButtons);
    expect(layout.labelToField).toBe(space.labelToField);
    expect(layout.boxPadding).toBe(space.boxPadding);
    expect(layout.message).toMatchObject({
      seconds: message.seconds,
      line: message.lineTopAndBottom,
      sidePadding: message.sidePadding,
      gap: message.gap,
      tickCircle: message.tickCircle,
      undoHeight: message.undoHeight,
      undoSidePadding: message.undoSidePadding,
      gapAbove: message.gapAbove,
      gapBelowWithButton: message.gapBelowWithButton,
      gapBelowWithTabs: message.gapBelowWithTabs,
    });
    expect(surfaceColors.paper.messageLine).toBe(message.lineColor);
    expect(surfaceColors.ink.messageLine).toBe(message.lineColorOnDark);
    expect(colors.message).toMatchObject({
      text: message.textColor,
      undoBackground: message.undoBackground,
      undoText: message.undoText,
    });
    expect(radius.messageUndo).toBe(message.undoRadius);
    expect(layout.tape).toEqual(designTokens.tape);
    expect(radius).toMatchObject(corner);
  });
});
