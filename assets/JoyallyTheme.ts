export const joyallyTheme = {
  light: {
    background: '#F7F8F0',
    surface: '#FFFEF8',
    surfaceMuted: '#E4EEDC',
    text: '#203831',
    textSecondary: '#4F665D',
    primary: '#77AB8F',
    primaryAction: '#AFDBC3',
    lakePanel: '#AECEAE',
    lakePanelEdge: '#729E7F',
    lakeData: '#34795A',
    onPrimaryAction: '#203831',
    primaryContainer: '#CFE7CC',
    success: '#396239',
    warning: '#87571D',
    error: '#A43F30',
    border: '#D4E0D6',
    focus: '#27664F',
  },
  dark: {
    background: '#10231F',
    surface: '#1B342D',
    surfaceMuted: '#274338',
    text: '#F0F6EC',
    textSecondary: '#BDCDC2',
    primary: '#A6DCC2',
    primaryAction: '#A6DCC2',
    onPrimaryAction: '#10231F',
    primaryContainer: '#2B5446',
    success: '#A8D3AC',
    warning: '#E5C47B',
    error: '#E5A394',
    border: '#85A295',
    focus: '#A6DCC2',
  },
  spacing: {
    micro: 4,
    small: 8,
    medium: 16,
    large: 24,
    section: 32,
  },
  radius: {
    control: 10,
    surface: 16,
    expressive: 20,
  },
  typography: {
    body: 16,
    bodyLineHeight: 24,
    label: 14,
    title: 24,
    titleLineHeight: 32,
  },
  breakpoints: {
    compactMax: 599,
    mediumMax: 839,
  },
  minimumTarget: {
    ios: 44,
    android: 48,
  },
  state: {
    disabledOpacity: 0.48,
    pressedOpacity: 0.84,
    focusWidth: 2,
    scrimOpacity: 0.36,
  },
  elevation: {
    resting: 0,
    floating: 4,
    modal: 12,
  },
  motion: {
    fast: 140,
    normal: 200,
    narrative: 550,
  },
} as const;

export type JoyallyTheme = typeof joyallyTheme;
export type JoyallyColorScheme =
  (typeof joyallyTheme)['light' | 'dark'];
