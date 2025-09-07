import { useState, useEffect } from 'react';
import { View, Image, ActivityIndicator, Text, Alert } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { createThumbnail } from "react-native-create-thumbnail";
import React from 'react';

type Props = {
  uri: string;
};

export default function VideoPlayer({ uri }: Props) {
  const [isReady, setIsReady] = useState(false);
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [thumbnailError, setThumbnailError] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const loadThumbnail = async () => {
      try {
        const { path } = await createThumbnail({ url: uri, timeStamp: 1000 });
        setThumbnail(path);
      } catch (error) {
        console.log('❌ Thumbnail alınamadı:', error);
        setThumbnailError(true);
      }
    };
    loadThumbnail();
  }, [uri]);

  const handleVideoError = (e: any) => {
    console.error("❌ Video yüklenirken hata:", e);
    setVideoError(true);
    Alert.alert("Video Error", "Video yüklenirken bir hata oluştu. Lütfen dosyayı kontrol edin.");
  };

  return (
    <View className="w-full aspect-video bg-black rounded-xl overflow-hidden relative">
      {/* Thumbnail, Loader veya Hata Mesajı */}
      {!isReady && !videoError && (
        <>
          {thumbnail && !thumbnailError ? (
            <Image
              source={{ uri: thumbnail }}
              className="w-full h-full absolute top-0 left-0"
              resizeMode="cover"
            />
          ) : (
            <View className="absolute inset-0 items-center justify-center bg-black">
              <ActivityIndicator size="large" color="#3B82F6" />
              {thumbnailError && (
                <Text className="text-white mt-2">Could not get preview.</Text>
              )}
            </View>
          )}
        </>
      )}

      {/* Video */}
      <Video
        source={{ uri }}
        className="w-full h-full"
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay={false}
        onLoad={() => setIsReady(true)}
        onError={handleVideoError}
        useNativeControls
      />

      {/* Hafif bir overlay (opsiyonel) */}
      {!isReady && !videoError && (
        <View className="absolute inset-0 bg-black/50" />
      )}

      {/* Video yüklenemezse hata mesajı */}
      {videoError && (
        <View className="absolute inset-0 items-center justify-center bg-red-500">
          <Text className="text-white font-bold">Video failed to load!</Text>
        </View>
      )}
    </View>
  );
}
