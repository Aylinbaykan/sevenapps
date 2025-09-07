import { View, Text, TextInput } from "react-native";

//import "../global.css";
type FormInputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
};

export function FormInput({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
}: FormInputProps) {
  return (
    <View>
      <Text className="text-sm font-medium text-gray-600">{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        multiline={multiline}
        className="border border-gray-300 rounded-lg p-3 text-base mt-1"
      />
    </View>
  );
}
