import { Dimensions, Platform } from "react-native";

const { width: rawWidth, height: rawHeight } = Dimensions.get('window');
const screenWidth = Platform.OS === 'web' ? Math.min(rawWidth, 390) : rawWidth;
const screenHeight = Platform.OS === 'web' ? Math.min(rawHeight, 844) : rawHeight;

export const ResponsiveDimensions = {
    screenWidth,
    screenHeight,


wp: (percentage) => (screenWidth * percentage) / 100,
hp: (percentage) => (screenHeight * percentage) / 100,

containerPadding: screenWidth * 0.05,
cardMargin: screenWidth * 0.04,
buttonHeight: screenHeight * 0.06,

isSmallScreen: screenWidth < 350,
isMediumScreen: screenWidth >= 350 && screenWidth < 400,
isLargeScreen: screenWidth >= 400,
}