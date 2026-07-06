import { ComponentProps } from "react";
import { StyleSheet, TextInput } from "react-native";

type Props = ComponentProps<typeof TextInput>;

export const TextArea = ({ style, ...props }: Props) => {
  return (
    <TextInput
      multiline
      numberOfLines={5}
      textAlignVertical="top"
      style={[styles.root, style]}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  root: {
    borderColor: "#D9D9D9",
    borderWidth: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    minHeight: 100,
  },
});