import { TextInput } from "react-native";

const Input = ({ style, ...props }) => {
  return <TextInput style={[{
    backgroundColor: "#e0e0e0",
    padding: 20,
    borderRadius: 6,
  }, style]} {...props} />;
};

export default Input;
