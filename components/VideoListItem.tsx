import { TouchableOpacity, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type VideoItem = {
  id: string;
  uri: string;
  name: string;
  description: string;
};

type Props = {
  video: VideoItem;
  onPress: () => void;
};

export default function VideoListItem({ video, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center justify-between bg-white rounded-2xl p-4 mb-3 shadow-sm"
    >
      {/* Sol Taraf - Metin Alanı */}
      <View className="flex-1">
        <Text
          className="text-blue-800 font-semibold text-base"
          numberOfLines={1}
        >
          {video.name}
        </Text>
        <Text className="text-blue-500 text-sm" numberOfLines={1}>
          {video.description || "No description"}
        </Text>
      </View>

      {/* Sağ Taraf - Play Butonu (Optimize) */}
      <TouchableOpacity
        onPress={onPress}
        className="items-center justify-center shadow-sm"
      >
        <Ionicons name="play" size={24} color="#3b82f6" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}
