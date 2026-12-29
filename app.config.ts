import 'dotenv/config';

export default {
  expo: {
    name: 'Nestled',
    slug: 'nestled',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/brand/app-icon.png',
    userInterfaceStyle: 'light',
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.chaoticwhirlwind.nestled',
      googleServicesFile: './src/library/firebase/configuration/GoogleService-Info.plist',
      icon: './assets/brand/app-icon.png',
      appleTeamId: '96S2GYT74X',
    },
    android: {
      package: 'com.chaoticwhirlwind.nestled',
      adaptiveIcon: {
        foregroundImage: './assets/brand/adaptive-icon.png',
        backgroundColor: '#7E1F24',
      },
      googleServicesFile: './src/library/firebase/configuration/google-services.json',
    },
    web: {
      favicon: './assets/brand/favicon.png',
    },
    scheme: 'nestled',
    plugins: [
      './plugins/withFmtFix',
      [
        'expo-splash-screen',
        {
          image: './assets/brand/splash-icon.png',
          resizeMode: 'contain',
          backgroundColor: '#E9E4D1',
        },
      ],
      'expo-router',
      'expo-secure-store',
      'expo-font',
      [
        'expo-image-picker',
        {
          photosPermission: 'Nestled reads the bill you choose, then forgets the picture.',
          cameraPermission: 'Nestled reads the bill you photograph, then forgets the picture.',
          microphonePermission: false,
        },
      ],
      '@react-native-firebase/app',
      '@react-native-firebase/auth',
      [
        'expo-build-properties',
        {
          ios: {
            useFrameworks: 'dynamic',
            buildReactNativeFromSource: true,
          },
          android: {
            kotlinVersion: '2.3.21',
          },
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
  },
};
