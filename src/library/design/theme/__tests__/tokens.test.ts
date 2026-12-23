import { readFileSync } from 'fs';
import { join } from 'path';

import { colors, surfaceColors } from '../colors';
import { layout } from '../constants';
import { radius } from '../radius';
import { tokens } from '../tokens';
import {
  amountVariantFor,
  greetingVariantFor,
  speaksAsTheApp,
  textVariants,
  typography,
} from '../typography';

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

    const { caprasimo, kalam } = type;

    expect(sizeOf('wordmark')).toBe(caprasimo.welcomeName);
    expect(sizeOf('titleTab')).toBe(caprasimo.tabTitle);
    expect(sizeOf('titleMonth')).toBe(caprasimo.monthName);
    expect(sizeOf('titleTour')).toBe(caprasimo.tourTitle);
    expect([sizeOf('title'), lineOf('title')]).toEqual(caprasimo.innerTitle);
    expect([sizeOf('titleShop'), lineOf('titleShop')]).toEqual(caprasimo.shopCount);
    expect([sizeOf('titleShopDone'), lineOf('titleShopDone')]).toEqual(caprasimo.shopDone);
    expect([sizeOf('greeting'), lineOf('greeting')]).toEqual(caprasimo.greeting);
    expect([sizeOf('greetingLong'), lineOf('greetingLong')]).toEqual(caprasimo.greetingLong);
    expect([sizeOf('underGreeting'), lineOf('underGreeting')]).toEqual(type.underGreeting);
    expect([sizeOf('amountLarge'), sizeOf('amountMedium'), sizeOf('amountSmall')]).toEqual([
      caprasimo.amount.upTo6Letters,
      caprasimo.amount.upTo8Letters,
      caprasimo.amount.longer,
    ]);
    expect(sizeOf('heroLine')).toBe(caprasimo.heroLine);
    expect(sizeOf('boxTitle')).toBe(caprasimo.boxTitle);
    expect(sizeOf('choiceTitle')).toBe(caprasimo.choiceTitle);
    expect(sizeOf('heading')).toBe(caprasimo.section);
    expect(sizeOf('buttonMain')).toBe(caprasimo.mainButton);
    expect(sizeOf('codeStrip')).toBe(caprasimo.houseCode);
    expect(sizeOf('loaderMessage')).toBe(caprasimo.finding);
    expect(sizeOf('rowTitleLarge')).toBe(type.shopRow);
    expect(sizeOf('rowTitleRegular')).toBe(type.row);
    expect(sizeOf('button')).toBe(type.secondButton);
    expect(sizeOf('label')).toBe(type.label);
    expect(sizeOf('field')).toBe(type.field);
    expect(sizeOf('body')).toBe(type.body);
    expect(sizeOf('caption')).toBe(type.small);
    expect(sizeOf('tab')).toBe(type.tab);
    expect([sizeOf('message'), lineOf('message')]).toEqual(type.message);
    expect(sizeOf('messageAction')).toBe(type.messageUndo);
    expect([sizeOf('tapeNote'), lineOf('tapeNote')]).toEqual(kalam.noteShort);
    expect([sizeOf('tapeNoteLong'), lineOf('tapeNoteLong')]).toEqual(kalam.noteLong);
    expect([sizeOf('tapeNoteWriting'), lineOf('tapeNoteWriting')]).toEqual(kalam.noteWriting);
    expect(sizeOf('code')).toBe(type.codeBox);
  });

  it('gives each of the three voices its own job', () => {
    const variantsIn = (fontFamily: string) =>
      Object.entries(textVariants)
        .filter(([, variant]) => variant.fontFamily === fontFamily)
        .map(([name]) => name);
    const appSpeaking = Object.values(textVariants).filter(
      variant => variant.fontFamily === typography.fonts.appSpeaking,
    );

    expect(variantsIn(typography.fonts.peopleSpeaking)).toEqual([
      'tapeNote',
      'tapeNoteLong',
      'tapeNoteWriting',
    ]);
    expect(appSpeaking.length).toBeGreaterThan(0);
    expect(appSpeaking.every(variant => variant.fontSize >= 24)).toBe(true);
    expect(speaksAsTheApp('boxTitle')).toBe(true);
    expect(speaksAsTheApp('body')).toBe(false);
  });

  it('picks the amount and greeting size from the length', () => {
    expect(amountVariantFor('₹1,280')).toBe('amountLarge');
    expect(amountVariantFor('₹12,800')).toBe('amountMedium');
    expect(amountVariantFor('₹1,25,000')).toBe('amountSmall');
    expect(greetingVariantFor('Evening, Mara.')).toBe('greeting');
    expect(greetingVariantFor('Mara is at the shop')).toBe('greetingLong');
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
    expect(layout.speakingToTape).toBe(space.speakingToTape);
    expect(layout.redBand).toMatchObject({
      startsFromTopOfTape: designTokens.redBand.behindTape.startsFromTopOfTape,
      endsBelowTape: designTokens.redBand.behindTape.endsBelowTape,
      welcomeStartsAt: designTokens.redBand.welcome.startsAtY,
    });
    expect(layout.settledBox).toEqual(designTokens.settledBox);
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
