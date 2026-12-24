import { File } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';

export type PictureSource = 'screenshot' | 'photo';

export class CameraNotAllowedError extends Error {}

const PICTURE_OPTIONS: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  quality: 1,
  allowsMultipleSelection: false,
  exif: false,
};

async function takePhoto(): Promise<ImagePicker.ImagePickerResult> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) throw new CameraNotAllowedError();
  return ImagePicker.launchCameraAsync(PICTURE_OPTIONS);
}

export async function getPicture(source: PictureSource): Promise<string | null> {
  const result =
    source === 'photo'
      ? await takePhoto()
      : await ImagePicker.launchImageLibraryAsync(PICTURE_OPTIONS);
  if (result.canceled) return null;
  return result.assets[0]?.uri ?? null;
}

export function throwPictureAway(uri: string): void {
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    return;
  }
}
