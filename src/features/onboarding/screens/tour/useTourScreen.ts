import { useEffect, useState } from 'react';

import { useRouter } from 'expo-router';

import { haptics } from '@/library/haptics/haptics';
import { sounds } from '@/library/sound/sounds';

import { ONBOARDING_ROUTES } from '../../domain/onboardingRoutes';
import {
  hintOfTrack,
  messageOfTrack,
  nextLevel,
  noteIsFinished,
  titleOfTrack,
  TOUR_NOTE,
  TOUR_START,
  TOUR_TRACK_COUNT,
  typedNote,
  type TourLevel,
  type TourProgress,
  type TourTrackNumber,
} from '../../domain/tour';

const TYPING_INTERVAL_MILLISECONDS = 45;

export function useTourScreen() {
  const router = useRouter();
  const [track, setTrack] = useState<TourTrackNumber>(0);
  const [progress, setProgress] = useState<TourProgress>(TOUR_START);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!isTyping) return undefined;
    const timer = setInterval(() => {
      setProgress(current => ({
        ...current,
        typedLetters: Math.min(current.typedLetters + 1, TOUR_NOTE.length),
      }));
    }, TYPING_INTERVAL_MILLISECONDS);
    return () => clearInterval(timer);
  }, [isTyping]);

  const noteFinished = noteIsFinished(progress);

  useEffect(() => {
    if (!noteFinished) return;
    setIsTyping(false);
    haptics.success();
    sounds.tape();
  }, [noteFinished]);

  const isLastTrack = track === TOUR_TRACK_COUNT - 1;
  const finish = () => router.replace(ONBOARDING_ROUTES.makeAccount);

  return {
    track,
    trackLabel: `Side A, track ${track + 1} of ${TOUR_TRACK_COUNT}`,
    title: titleOfTrack(track),
    hint: hintOfTrack(track),
    message: messageOfTrack(track, progress),
    messageIsLarge: isLastTrack,
    note: typedNote(progress),
    level: progress.level,
    coinIsSplit: progress.coinIsSplit,
    nextLabel: isLastTrack ? 'Start' : 'Next',
    skip: finish,
    writeNote: () => {
      if (isTyping || noteFinished) return;
      haptics.light();
      setIsTyping(true);
    },
    turnReel: () => {
      haptics.select();
      setProgress(current => ({ ...current, level: nextLevel(current.level) }));
    },
    setLevel: (level: TourLevel) => setProgress(current => ({ ...current, level })),
    splitCoin: () => {
      haptics.success();
      sounds.coin();
      setProgress(current => ({ ...current, coinIsSplit: !current.coinIsSplit }));
    },
    goBack: () => {
      if (track === 0) {
        if (router.canGoBack()) router.back();
        else router.replace(ONBOARDING_ROUTES.welcome);
        return;
      }
      setTrack((track - 1) as TourTrackNumber);
    },
    goNext: () => {
      if (isLastTrack) {
        finish();
        return;
      }
      setTrack((track + 1) as TourTrackNumber);
    },
  };
}
