import { TextInput } from 'react-native'
import { Colors } from '../constants/Colors'
import { Ionicons } from '@expo/vector-icons';

const ThemedInput = ({ style, iconName, placeholderTextColor = '#666', ...props }) => {
  return (
    <>
    <TextInput
    placeholderTextColor={placeholderTextColor}
    style={[
       {
        backgroundColor:Colors.uiBackground,
        color:Colors.text,
        padding:20,
        borderRadius:6,
        fontFamily:'MontserratZ-Regular'
       },
       style
    ]}
    {...props}
    />
    </>
  )
}

export default ThemedInput