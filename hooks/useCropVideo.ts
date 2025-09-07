// // src/hooks/useCropVideo.ts
// import { useMutation } from "@tanstack/react-query";
// import * as FileSystem from "expo-file-system";
// // ⚠️ expo-trim-video paketi: PDF'e göre trimVideo fonksiyonu var.
// // Aşağıdaki import, kütüphanenin gerçek export ismine göre değişebilir.
// // Repo'daki isme göre uyarlayabilirsin (örn: { trimVideo }).
// import { trimVideo } from "expo-trim-video"; 

// type CropArgs = {
//   uri: string;
//   start: number;     // saniye
//   duration: number;  // saniye (biz 5 kullanıyoruz)
// };

// export function useCropVideo() {
//   return useMutation({
//     mutationKey: ["cropVideo"],
//     mutationFn: async ({ uri, start, duration }: CropArgs) => {
//       const end = start + duration;

//       // Bazı video kaynaklarında 'file://' şeması eksik olabiliyor
//       const safeUri = uri.startsWith("file://") ? uri : `file://${uri}`;

//       // ⚠️ trimVideo fonksiyonunun imzasını pakete göre uyarlayın.
//       // Örn. bazı lib'ler ms bekleyebilir: start*1000, end*1000.
//       // PDF, start/end noktasını gönderip bir çıktı URI döndürmeyi hedefliyor.
//       const outPath: string = await trimVideo({
//         uri: safeUri,
//         start,   // saniye
//         end,     // saniye
//         // outputExt: "mp4" vb. varsa burada geçebilirsin
//       });

//       // Çıktıyı kalıcı klasöre taşı (opsiyonel, dokunma istersen)
//       const normalized = outPath.startsWith("file://") ? outPath : `file://${outPath}`;
//       const dest = `${FileSystem.documentDirectory}cropped_${Date.now()}.mp4`;
//       await FileSystem.copyAsync({ from: normalized, to: dest });

//       return dest; // kalıcı uri
//     },
//   });
// }


// src/hooks/useCropVideo.ts
import { useMutation } from "@tanstack/react-query";
import * as FileSystem from "expo-file-system";
import { trimVideo } from "expo-trim-video";

type CropArgs = {
  uri: string;
  start: number;    // seconds
  duration: number; // seconds
};

export function useCropVideo() {
  return useMutation({
    mutationKey: ["cropVideo"],
    mutationFn: async ({ uri, start, duration }: CropArgs) => {
      const end = start + duration;

      // Güvenli URI
      const safeUri = uri.startsWith("file://") ? uri : `file://${uri}`;

      // 🎯 expo-trim-video saniye bazlı çalışıyor, ms yok
      const result: any = await trimVideo({
        uri: safeUri,
        start,
        end,
      });

      // Paket bazen string, bazen obje döndürebilir → normalize et
      const outPath: string =
        typeof result === "string" ? result : result?.uri;

      if (!outPath) {
        throw new Error("Trimming failed: Empty URI received.");
      }

      // Kalıcı klasöre taşı
      const normalized =
        outPath.startsWith("file://") ? outPath : `file://${outPath}`;
      const dest = `${FileSystem.documentDirectory}cropped_${Date.now()}.mp4`;
      await FileSystem.copyAsync({ from: normalized, to: dest });

      return dest; // kalıcı URI
    },
  });
}

