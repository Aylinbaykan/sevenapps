import { TouchableOpacity, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type PrimaryButtonProps = {
  title: string;
  iconName: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  disabled?: boolean; // ✅ yeni eklendi
};

export function PrimaryButton({
  title,
  iconName,
  onPress,
  disabled = false, // ✅ varsayılan false
}: PrimaryButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled} // ✅ native disable
      className={`flex-row items-center justify-center rounded-lg py-3 mt-4
        ${disabled ? "bg-gray-400" : "bg-blue-600"} 
        ${disabled ? "opacity-60" : "opacity-100"}
      `}
    >
      <Ionicons
        name={iconName}
        size={22}
        color="white"
        style={{ opacity: disabled ? 0.7 : 1 }}
      />
      <Text
        className={`ml-2 font-semibold text-white ${
          disabled ? "opacity-70" : "opacity-100"
        }`}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}
