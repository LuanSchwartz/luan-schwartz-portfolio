import { getOverrideSystemColors } from '@nexpy/design-system'

const customDesignSystemColors = getOverrideSystemColors({
  systemPrimary: '#3478F6',
  systemDanger: '#EF4444',
  systemWarning: '#F59E0B',
  systemSafe: '#22C55E',
  systemFocus: '#60A5FA',
  systemDisabled: '#303B4B',
  systemText: '#F8FAFC',
  systemBlack: '#000000',
  systemLightGrey: '#94A3B8',
  systemTranslucidBlack: 'rgba(0, 0, 0, 0.3)',
  systemWhite: '#FFFFFF',
})

export const customTheme = {
  colors: {
    ...customDesignSystemColors,

    Primary: '#6EB8FF',
    Secondary: '#00BFFF',
    EletricBlue: '#0858E6',
    Surface: '#050914',
    SyntaxViolet: '#A78BFA',
    InverseSurface: '#E6EEFF',
    SurfaceContainerLow: '#0B1222',
    DarkSurface: '#A8B8D8',
    PrimaryContainer: '#0858E6',
    SurfaceVariant: '#1E3256',
    SurfaceContainerHigh: '#172440',
    Success: '#34D399',
    SurfaceDim: '#03060D',
  },
}
