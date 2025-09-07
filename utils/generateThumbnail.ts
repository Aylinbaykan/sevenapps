import { createThumbnail } from 'react-native-create-thumbnail';
import * as FileSystem from 'expo-file-system';

export const generateThumbnail = async (inputUri: string): Promise<string> => {
  try {
    // Video kaynağını düzenle
    const safeInput = inputUri.replace('file://', '');

    // Thumbnail oluşturma
    const { path } = await createThumbnail({
      url: safeInput,
      timeStamp: 1000, // 1. saniyeden kare al
    });

    // Cache klasörüne taşı
    const outputUri = `${FileSystem.cacheDirectory}thumb_${Date.now()}.jpg`;
    await FileSystem.copyAsync({
      from: path,
      to: outputUri,
    });

    console.log('Thumbnail created at:', outputUri);
    return outputUri;
  } catch (error) {
    console.error('Thumbnail generation failed:', error);
    throw new Error('Thumbnail generation failed');
  }
};
