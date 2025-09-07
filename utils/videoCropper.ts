// utils/videoCropper.ts
import { trim } from 'react-native-video-trim';
import * as FileSystem from 'expo-file-system';

/**
 * start ve duration saniye cinsinden gelir.
 * trim() seçenekleri milisaniye bekler.
 */
export async function cropVideo(inputUri: string, start = 0, duration = 5): Promise<string> {
  const startMs = Math.round(start * 1000);
  const endMs   = Math.round((start + duration) * 1000);

  // trim yerel “app storage” içinde bir dosya üretir ve yolunu döndürür.
  const outPath = await trim(decodeURIComponent(inputUri), {
    startTime: startMs,
    endTime: endMs,
    type: 'video',        // opsiyonel
    outputExt: 'mp4',     // opsiyonel (varsayılan mp4)
    // enableRotation: true, rotationAngle: 90 // rotasyon gerekiyorsa
  });

  // Bazı platformlarda "file://" şeması olmadan gelebilir; ekleyelim:
  const normalized = outPath.startsWith('file://') ? outPath : `file://${outPath}`;

  // İstersen kalıcı klasöre taşı:
  const dest = `${FileSystem.documentDirectory}cropped_${Date.now()}.mp4`;
  await FileSystem.copyAsync({ from: normalized, to: dest });

  return dest; // Artık kalıcı, uygulama silinene kadar durur
}
