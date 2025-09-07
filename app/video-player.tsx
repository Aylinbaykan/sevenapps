// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   Alert,
//   KeyboardAvoidingView,
//   ScrollView,
//   Platform,
// } from "react-native";
// import { router, useLocalSearchParams } from "expo-router";
// import MultiSlider from "@ptomasroos/react-native-multi-slider";
// import { useVideoStore } from "../store/videoStore";
// import { cropVideo } from "../utils/videoCropper";
// import { generateThumbnail } from "../utils/generateThumbnail";
// import { FormInput } from "@/components/FormInput";
// import { PrimaryButton } from "@/components/PrimaryButton";

// // expo-video
// import { VideoView, useVideoPlayer } from "expo-video";
// import { useEvent } from "expo";

// export default function VideoPlayerScreen() {
//   const { uri } = useLocalSearchParams<{ uri: string }>();
//   const addVideo = useVideoStore((s) => s.addVideo);

//   const [videoDuration, setVideoDuration] = useState(0);
//   const [range, setRange] = useState<[number, number]>([0, 5]);
//   const [showMetadataForm, setShowMetadataForm] = useState(false);
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");

//   const segmentDuration = 5;
//   const source = uri ? decodeURIComponent(uri) : null;

//   // Player setup (callback 2. argüman)
//   const player = useVideoPlayer(source, (p) => {
//     p.muted = false;
//     p.loop = false;
//   });

//   // ✅ useEvent: 3. argüman payload'ın başlangıç hali olmalı
//   useEvent(player, "statusChange", null);

//   useEffect(() => {
//     const dur = Math.floor(player.duration ?? 0);
//     if (dur > 0) {
//       setVideoDuration(dur);
//       setRange([0, Math.min(segmentDuration, dur)]);
//     }
//   }, [player.duration]);

//   if (!source) {
//     return (
//       <View className="flex-1 justify-center items-center">
//         <Text className="text-red-500">No video selected.</Text>
//       </View>
//     );
//   }

//   const handleRangeChange = (values: number[]) => {
//     let [newStart, newEnd] = values;

//     if (newEnd - newStart < segmentDuration) {
//       if (newStart + segmentDuration <= videoDuration) {
//         newEnd = newStart + segmentDuration;
//       } else {
//         newStart = Math.max(0, videoDuration - segmentDuration);
//         newEnd = videoDuration;
//       }
//     }

//     if (newEnd > videoDuration) {
//       newEnd = videoDuration;
//       newStart = Math.max(0, newEnd - segmentDuration);
//     }

//     setRange([newStart, newEnd]);
//   };

//   const handleTrimAndNext = () => {
//     const [start, end] = range;
//     if (end - start !== segmentDuration) {
//       Alert.alert("Error", "The selection must be exactly 5 seconds!");
//       return;
//     }
//     // expo-video’da seek => currentTime
//     player.currentTime = start;
//     player.pause();
//     setShowMetadataForm(true);
//   };

//   const handleSaveVideo = async () => {
//     try {
//       const [start, end] = range;
//       const duration = end - start;

//       const croppedUri = await cropVideo(source!, start, duration);
//       const thumbnailUri = await generateThumbnail(croppedUri);

//       addVideo({
//         id: Date.now().toString(),
//         uri: croppedUri,
//         thumbnailUri,
//         name,
//         description,
//       });

//       Alert.alert("Successful", "The video was recorded successfully!", [
//         { text: "Okay", onPress: () => router.replace("/") },
//       ]);
//     } catch (err: any) {
//       console.error("Video save error:", err);
//       Alert.alert(
//         "Error",
//         `There was a problem saving the video:\n${String(err?.message ?? err)}`
//       );
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === "ios" ? "padding" : undefined}
//       className="flex-1 bg-gray-100"
//     >
//       <ScrollView
//         contentContainerStyle={{ padding: 16 }}
//         keyboardShouldPersistTaps="handled"
//       >
//         <View className="w-full aspect-video bg-black rounded-lg overflow-hidden">
//           <VideoView
//             player={player}
//             style={{ width: "100%", height: "100%" }}
//             allowsFullscreen
//             allowsPictureInPicture
//             contentFit="contain"
//           />
//         </View>

//         <View className="mt-6 bg-white p-4 rounded-xl shadow-sm">
//           <Text className="text-center font-bold text-gray-800 mb-4">
//             🎬 Select Exact 5-Second Segment
//           </Text>

//           <MultiSlider
//             values={range}
//             min={0}
//             max={videoDuration}
//             step={1}
//             snapped
//             allowOverlap={false}
//             selectedStyle={{ backgroundColor: "#3b82f6" }}
//             unselectedStyle={{ backgroundColor: "#e5e7eb" }}
//             markerStyle={{ backgroundColor: "#2563EB" }}
//             onValuesChange={handleRangeChange}
//             onValuesChangeFinish={handleRangeChange}
//           />

//           <Text className="text-center mt-2 text-gray-700">
//             Start: {range[0]}s - End: {range[1]}s
//           </Text>

//           <View className="flex-row justify-between mt-1">
//             <Text className="text-gray-500">0s</Text>
//             <Text className="text-gray-500">{videoDuration}s</Text>
//           </View>

//           {!showMetadataForm && (
//             <PrimaryButton
//               title="Trim & Next"
//               iconName="cut"
//               onPress={handleTrimAndNext}
//             />
//           )}
//         </View>

//         {showMetadataForm && (
//           <View className="mt-4 bg-white p-4 rounded-xl shadow-sm">
//             <Text className="text-xl font-bold text-gray-800 mb-4">
//               📄 Add Metadata
//             </Text>

//             <FormInput
//               label="Video Name"
//               value={name}
//               onChangeText={setName}
//               placeholder="Enter video name"
//             />
//             <FormInput
//               label="Description"
//               value={description}
//               onChangeText={setDescription}
//               placeholder="Enter video description"
//               multiline
//             />
//             <PrimaryButton
//               title="Save Changes"
//               iconName="checkmark-circle"
//               onPress={handleSaveVideo}
//             />
//           </View>
//         )}
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }
// video-player.tsx (GÜNCEL)
import React, { useEffect, useState } from "react";
import {
  View, Text, Alert, KeyboardAvoidingView, ScrollView, Platform,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import { useVideoStore } from "../store/videoStore";
// ❌ KALDIR: import { cropVideo } from "../utils/videoCropper";
import { generateThumbnail } from "../utils/generateThumbnail";
import { FormInput } from "@/components/FormInput";
import { PrimaryButton } from "@/components/PrimaryButton";
// expo-video
import { VideoView, useVideoPlayer } from "expo-video";
import { useEvent } from "expo";
// ✅ YENİ
import { useCropVideo } from "@/hooks/useCropVideo";

export default function VideoPlayerScreen() {
  const { uri } = useLocalSearchParams<{ uri: string }>();
  const addVideo = useVideoStore((s) => s.addVideo);

  const [videoDuration, setVideoDuration] = useState(0);
  const [range, setRange] = useState<[number, number]>([0, 5]);
  const [showMetadataForm, setShowMetadataForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const segmentDuration = 5;
  const source = uri ? decodeURIComponent(uri) : null;

  const player = useVideoPlayer(source, (p) => {
    p.muted = false;
    p.loop = false;
  });

  useEvent(player, "statusChange", null);

  useEffect(() => {
    const dur = Math.floor(player.duration ?? 0);
    if (dur > 0) {
      setVideoDuration(dur);
      setRange([0, Math.min(segmentDuration, dur)]);
    }
  }, [player.duration]);

  // ✅ Mutasyon
  const cropMutation = useCropVideo();

  if (!source) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-red-500">No video selected.</Text>
      </View>
    );
  }

  const handleRangeChange = (values: number[]) => {
    let [newStart, newEnd] = values;

    if (newEnd - newStart < segmentDuration) {
      if (newStart + segmentDuration <= videoDuration) {
        newEnd = newStart + segmentDuration;
      } else {
        newStart = Math.max(0, videoDuration - segmentDuration);
        newEnd = videoDuration;
      }
    }

    if (newEnd > videoDuration) {
      newEnd = videoDuration;
      newStart = Math.max(0, newEnd - segmentDuration);
    }

    setRange([newStart, newEnd]);
  };

  const handleTrimAndNext = () => {
    const [start, end] = range;
    if (end - start !== segmentDuration) {
      Alert.alert("Error", "The selection must be exactly 5 seconds!");
      return;
    }
    player.currentTime = start;
    player.pause();
    setShowMetadataForm(true);
  };

  const handleSaveVideo = async () => {
    try {
      const [start, end] = range;
      const duration = end - start;

      // ✅ TanStack Query ile kırp
      const croppedUri = await cropMutation.mutateAsync({
        uri: source!,
        start,
        duration,
      });

      const thumbnailUri = await generateThumbnail(croppedUri);

      await addVideo({
        id: Date.now().toString(),
        uri: croppedUri,
        thumbnailUri,
        name,
        description,
      });

      Alert.alert("Successful", "The video was recorded successfully!", [
        { text: "Okay", onPress: () => router.replace("/") },
      ]);
    } catch (err: any) {
      console.error("Video save error:", err);
      Alert.alert(
        "Error",
        `There was a problem saving the video:\n${String(err?.message ?? err)}`
      );
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-gray-100"
    >
      <ScrollView
        contentContainerStyle={{ padding: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="w-full aspect-video bg-black rounded-lg overflow-hidden">
          <VideoView
            player={player}
            style={{ width: "100%", height: "100%" }}
            allowsFullscreen
            allowsPictureInPicture
            contentFit="contain"
          />
        </View>

        <View className="mt-6 bg-white p-4 rounded-xl shadow-sm">
          <Text className="text-center font-bold text-gray-800 mb-4">
            🎬 Select Exact 5-Second Segment
          </Text>

          <MultiSlider
            values={range}
            min={0}
            max={videoDuration}
            step={1}
            snapped
            allowOverlap={false}
            selectedStyle={{ backgroundColor: "#3b82f6" }}
            unselectedStyle={{ backgroundColor: "#e5e7eb" }}
            markerStyle={{ backgroundColor: "#2563EB" }}
            onValuesChange={handleRangeChange}
            onValuesChangeFinish={handleRangeChange}
          />

          <Text className="text-center mt-2 text-gray-700">
            Start: {range[0]}s - End: {range[1]}s
          </Text>

          <View className="flex-row justify-between mt-1">
            <Text className="text-gray-500">0s</Text>
            <Text className="text-gray-500">{videoDuration}s</Text>
          </View>

          {!showMetadataForm && (
            <PrimaryButton
              title={cropMutation.isPending ? "Trimming..." : "Trim & Next"}
              iconName="cut"
              onPress={handleTrimAndNext}
            />
          )}
        </View>

        {showMetadataForm && (
          <View className="mt-4 bg-white p-4 rounded-xl shadow-sm">
            <Text className="text-xl font-bold text-gray-800 mb-4">
              📄 Add Metadata
            </Text>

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
              title={cropMutation.isPending ? "Saving..." : "Save Changes"}
              iconName="checkmark-circle"
              onPress={handleSaveVideo}
              disabled={cropMutation.isPending || !name.trim()}
            />
            {cropMutation.isError ? (
              <Text className="text-red-600 mt-2">
                Trimming failed, please try again.
              </Text>
            ) : null}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
