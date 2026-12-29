import { extractTextFromImage, isSupported } from 'expo-text-extractor';

export async function readTextInPicture(uri: string): Promise<string[]> {
  if (!isSupported) return [];
  return extractTextFromImage(uri);
}
