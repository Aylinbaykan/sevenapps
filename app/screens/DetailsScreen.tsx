import { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { useVideoStore } from "../../store/videoStore";
import "../../global.css";
import { FormInput } from "@/components/FormInput";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const video = useVideoStore((state) => state.videos.find((v) => v.id === id));

  const updateVideo = useVideoStore((state) => state.updateVideo);

  const [name, setName] = useState(video?.name || "");
  const [description, setDescription] = useState(video?.description || "");

  if (!video) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <Text className="text-red-500 text-lg">Video not found!</Text>
      </View>
    );
  }

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert("Error", "Video name is required.");
      return;
    }

    updateVideo(video.id, { name, description });
    Alert.alert("Success", "Video details updated!");
  };

  return (
    <View className="flex-1 p-4 bg-gray-50">
      <Text className="text-lg font-bold text-blue-700 mb-4">
        Edit Video Details
      </Text>

      <View className="bg-white rounded-2xl p-4 shadow-md space-y-4">
        <FormInput
          label="Video Name"
          value={name}
          onChangeText={setName}
          placeholder="Enter video name"
        />
        <FormInput
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Enter video description"
          multiline
        />

        <PrimaryButton
          title="Save Changes"
          iconName="checkmark-circle"
          onPress={handleSave}
        />
      </View>
    </View>
  );
}
