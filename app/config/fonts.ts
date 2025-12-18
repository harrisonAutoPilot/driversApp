import { MD3Typescale } from "react-native-paper/lib/typescript/types"
import {scaleFontSize} from "~config/scaling";


const fontConfig: MD3Typescale = {
  default: {
    fontFamily: 'AnekLatin-Regular',
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  headlineSmall: {
    fontFamily: 'AnekLatin-SemiBold',
    fontWeight: '600',
    letterSpacing: 0,
    // lineHeight: 24,
    // fontSize: 18,
    lineHeight: scaleFontSize(24),
    fontSize: scaleFontSize(18),
    // fontSize: RFValue(24, Dimensions.get("screen").height)

  },
  headlineMedium: {
    fontFamily: 'AnekLatin-SemiBold',
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: scaleFontSize(36),
    // lineHeight: 36,
    fontSize: scaleFontSize(28)
    // fontSize: 28
    // fontSize: RFValue(28, Dimensions.get("screen").height)
  },
  headlineLarge: {
    fontFamily: 'AnekLatin-SemiBold',
    fontWeight: '600',
    letterSpacing: 0,
    // lineHeight: 40,
    lineHeight: scaleFontSize(40),
    // fontSize: 32,
    fontSize: scaleFontSize(32)
  },
  titleSmall: {
    fontFamily: 'AnekLatin-SemiBold',
    fontWeight: '600',
    letterSpacing: 0.1,
    // lineHeight: 20,
    // fontSize: 14,
    lineHeight: scaleFontSize(20),
    fontSize: scaleFontSize(14),
  },
  titleMedium: {
    fontFamily: 'AnekLatin-SemiBold',
    fontWeight: '600',
    letterSpacing: 0.1,
    // lineHeight: 24,
    // fontSize: 16,
    lineHeight: scaleFontSize(24),
    fontSize: scaleFontSize(16),

  },
  titleLarge: {
    fontFamily: 'AnekLatin-SemiBold',
    fontWeight: '600',
    letterSpacing: 0,
    // lineHeight: 28,
    // fontSize: 22,
    lineHeight: scaleFontSize(28),
    fontSize: scaleFontSize(22),
  },
  labelSmall: {
    fontFamily: 'AnekLatin-Regular',
    fontWeight: '400',
    letterSpacing: 0.4,
    // lineHeight: 16,
    // fontSize: 12,
    lineHeight: scaleFontSize(16),
    fontSize: scaleFontSize(12),
  },
  labelMedium: {
    fontFamily: 'AnekLatin-Medium',
    fontWeight: '500',
    letterSpacing: 0.5,
    // lineHeight: 16,
    // fontSize: 12,
    lineHeight: scaleFontSize(16),
    fontSize: scaleFontSize(12),
  },
  labelLarge: {
    fontFamily: 'AnekLatin-Medium',
    fontWeight: '500',
    letterSpacing: 0.1,
    // lineHeight: 20,
    lineHeight: scaleFontSize(20),
    // fontSize: 14,
    fontSize: scaleFontSize(14)
  },
  displaySmall: {
    fontFamily: 'AnekLatin-Regular',
    fontWeight: '400',
    letterSpacing: 0,
    // lineHeight: 12,
    // fontSize: 12,
    lineHeight: scaleFontSize(12),
    fontSize: scaleFontSize(12),
  },
  displayMedium: {
    fontFamily: 'AnekLatin-Regular',
    fontWeight: '400',
    letterSpacing: 0.4,
    // lineHeight: 12,
    // fontSize: 12,
    lineHeight: scaleFontSize(12),
    fontSize: scaleFontSize(12),
  },
  displayLarge: {
    fontFamily: 'AnekLatin-SemiBold',
    fontWeight: '600',
    letterSpacing: 0,
    // lineHeight: 52,
    // fontSize: 45,
    lineHeight: scaleFontSize(52),
    fontSize: scaleFontSize(45),
    // fontSize: RFValue(45, Dimensions.get("screen").height)
  },
  bodySmall: {
    fontFamily: 'AnekLatin-Regular',
    fontWeight: '400',
    letterSpacing: 0.4,
    // lineHeight: 16,
    // fontSize: 14,
    lineHeight: scaleFontSize(16),
    fontSize: scaleFontSize(14)
  },
  bodyMedium: {
    fontFamily: 'AnekLatin-Regular',
    fontWeight: '400',
    letterSpacing: 0.25,
    // lineHeight: 20,
    lineHeight: scaleFontSize(20),
    // fontSize: 14,
    fontSize: scaleFontSize(14),
  },
  bodyLarge: {
    fontFamily: 'AnekLatin-Regular',
    fontWeight: '400',
    letterSpacing: 0.5,
    // lineHeight: 24,
    // fontSize: 16,
    lineHeight: scaleFontSize(24),
    fontSize: scaleFontSize(16),
  }
}

export default fontConfig