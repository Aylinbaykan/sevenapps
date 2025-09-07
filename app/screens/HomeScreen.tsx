import { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ActionSheetIOS,
  ActivityIndicator,
  Modal,
} from "react-native";
import { useRouter } from "expo-router";
import { useVideoStore } from "../../store/videoStore";
import VideoListItem from "../../components/VideoListItem";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { setupDatabase } from "../../db/videoDB"; // 📥 Yeni ekledik
import "../../global.css";

export default function HomeScreen() {
  const router = useRouter();
  const videos = useVideoStore((state) => state.videos);
  const loadVideos = useVideoStore((state) => state.loadVideos);
  const [loading, setLoading] = useState(false);

  // ✅ Ekran açıldığında veritabanını setup et ve videoları yükle
  useEffect(() => {
    const initDBAndLoadVideos = async () => {
      try {
        await setupDatabase(); // DB oluşturulmazsa oluşturulur
        await loadVideos(); // DB'den videolar çekilir
      } catch (error) {
        console.error("Database init or video load error:", error);
        Alert.alert(
          "Hata",
          "Veritabanı hazırlanırken veya videolar yüklenirken bir sorun oluştu."
        );
      }
    };

    initDBAndLoadVideos();
  }, []);

  const handleAddVideo = () => {
    ActionSheetIOS.showActionSheetWithOptions(
      {
        options: ["Choose from Gallery", "Choose from Files", "Cancel"],

        cancelButtonIndex: 2,
      },
      (buttonIndex) => {
        if (buttonIndex === 0) pickVideoFromGallery();
        else if (buttonIndex === 1) pickVideoFromFiles();
      }
    );
  };

  const pickVideoFromGallery = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          "Gallery permission is required to select videos."
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Videos,
        quality: 1,
      });

      if (result.canceled) {
        Alert.alert("No Video Selected", "You left without choosing a video.");
        return;
      }

      const video = result.assets?.[0];
      if (!video?.uri) {
        Alert.alert(
          "iCloud Uyarısı",
          "Seçtiğiniz video iCloud’da olabilir ve tam indirilmemiş."
        );
        return;
      }

      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        router.push(`/video-player?uri=${encodeURIComponent(video.uri)}`);
      }, 1000);
    } catch (error) {
      console.error("Video seçme hatası:", error);
      Alert.alert("Error", "A problem occurred, please try again.");
    }
  };

  const pickVideoFromFiles = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "video/*",
      });

      if (result.canceled) {
        Alert.alert("Canceled", "You did not select any video.");
        return;
      }

      const video = result.assets?.[0] || result;

      if (!video?.uri) {
        Alert.alert(
          "Failed to Select File.",
          "The path to the selected video could not be read. Please try again."
        );
        return;
      }

      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        router.push(`/video-player?uri=${encodeURIComponent(video.uri)}`);
      }, 1000);
    } catch (error) {
      console.error("Dosya seçme hatası:", error);
      Alert.alert("Error", "A problem occurred, please try again.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <View className="flex-row items-center justify-between bg-white p-4 shadow-sm border-b border-gray-200">
        <Text className="text-xl font-semibold flex-row items-center text-gray-800">
          <Text className="text-2xl font-bold">📹 </Text>
          <Text className="ml-2">My Videos</Text>
        </Text>
        <TouchableOpacity
          className="p-2 bg-blue-500 rounded-full active:scale-90"
          onPress={handleAddVideo}
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {videos.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Ionicons name="film-outline" size={48} color="#9CA3AF" />
          <Text className="text-gray-500 mt-2">
            No videos yet. Start by adding one!
          </Text>
        </View>
      ) : (
        <FlatList
          data={videos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <VideoListItem
              video={item}
              onPress={() => {
                router.push({
                  pathname: "/details/[id]",
                  params: { id: item.id },
                });
              }}
            />
          )}
          ItemSeparatorComponent={() => <View className="h-3" />}
          contentContainerStyle={{ padding: 12 }}
        />
      )}

      <TouchableOpacity
        className="absolute bottom-6 self-center bg-blue-500 p-4 rounded-full shadow-lg flex-row items-center active:scale-95"
        onPress={handleAddVideo}
      >
        <Ionicons name="videocam" size={20} color="white" />
        <Text className="text-white ml-2 font-semibold">Add New Video</Text>
      </TouchableOpacity>

      <Modal transparent visible={loading}>
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white p-6 rounded-lg flex items-center">
            <ActivityIndicator size="large" color="#2563EB" />
            <Text className="mt-2 text-gray-600">Video is loading...</Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
