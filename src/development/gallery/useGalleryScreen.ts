import { useCallback, useMemo, useState } from 'react';

import { useLocalSearchParams } from 'expo-router';

import type { ChipGroup } from '@/library/design/components/inputs/ChipPicker';

import { GALLERY_START, GALLERY_STARTS_WITH_SETTINGS_OPEN } from './galleryStart';
import {
  GALLERY_COMPONENT_STATES,
  GALLERY_SECTIONS,
  GALLERY_SURFACES,
  GALLERY_TEXT_SIZES,
  TEXT_SCALE,
  type GallerySettings,
} from './galleryTypes';

type SettingName = keyof GallerySettings;

const SETTING_TITLES: Record<SettingName, string> = {
  section: 'Section',
  surface: 'Surface',
  textSize: 'Text size',
  componentState: 'State',
};

const SETTING_CHOICES: Record<SettingName, string[]> = {
  section: GALLERY_SECTIONS,
  surface: GALLERY_SURFACES,
  textSize: GALLERY_TEXT_SIZES,
  componentState: GALLERY_COMPONENT_STATES,
};

const SETTING_NAMES = Object.keys(SETTING_TITLES) as SettingName[];
const KEY_SEPARATOR = ':';

function startFrom(requested: Partial<Record<SettingName, string>>): GallerySettings {
  const chosen = SETTING_NAMES.flatMap(settingName => {
    const choice = requested[settingName];
    return choice && SETTING_CHOICES[settingName].includes(choice) ? [[settingName, choice]] : [];
  });
  return { ...GALLERY_START, ...Object.fromEntries(chosen) };
}

export function useGalleryScreen() {
  const requested = useLocalSearchParams<Partial<Record<SettingName | 'settings', string>>>();
  const [settings, setSettings] = useState<GallerySettings>(() => startFrom(requested));
  const [controlsAreOpen, setControlsAreOpen] = useState(
    requested.settings ? requested.settings === 'open' : GALLERY_STARTS_WITH_SETTINGS_OPEN,
  );

  const chipGroups = useMemo<ChipGroup[]>(
    () =>
      SETTING_NAMES.map(settingName => ({
        name: SETTING_TITLES[settingName],
        items: SETTING_CHOICES[settingName].map(choice => ({
          key: `${settingName}${KEY_SEPARATOR}${choice}`,
          label: choice,
          selected: settings[settingName] === choice,
        })),
      })),
    [settings],
  );

  const chooseSetting = useCallback((key: string) => {
    const [settingName, choice] = key.split(KEY_SEPARATOR);
    setSettings(current => ({ ...current, [settingName]: choice }));
  }, []);

  return {
    settings,
    textScale: TEXT_SCALE[settings.textSize],
    chipGroups,
    chooseSetting,
    controlsAreOpen,
    toggleControls: () => setControlsAreOpen(current => !current),
  };
}
