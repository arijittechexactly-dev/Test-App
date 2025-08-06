import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextInputProps,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
} from 'react-native';

export interface InputFieldProps extends TextInputProps {
  containerStyle?: StyleProp<ViewStyle>;
  iconImage?: ImageSourcePropType;
  onIconPress?: () => void;
}

const InputField: React.FC<InputFieldProps> = ({
  containerStyle,
  iconImage,
  onIconPress,
  style,
  ...props
}) => {
  return (
    <View style={[styles.inputContainer, containerStyle]}>
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor="#999"
        {...props}
      />
      {iconImage && (
        <TouchableOpacity
          onPress={onIconPress}
          style={styles.iconContainer}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Image
            source={iconImage}
            style={styles.iconImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e1e1e1',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#f9f9f9',
    height: 56,
    justifyContent: 'space-between',
  },
  input: {
    flex: 1,
    color: '#333',
    fontSize: 16,
    fontFamily: 'System',
    paddingVertical: 0,
    height: '100%',
    paddingRight: 40,
  },
  iconContainer: {
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    width: 40,
  },
  iconImage: {
    width: 24,
    height: 24,
    tintColor: '#666',
  },
});

export default InputField;