import React, { useState, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  Pressable,
  FlatList,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useKeyboardHandler } from 'react-native-keyboard-controller';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  withTiming,
} from 'react-native-reanimated';

import { NestledButton } from '@components/Core/NestledButton';
import { NestledText } from '@components/Core/NestledText';
import { NestledTextInput } from '@components/Core/NestledTextInput';
import { GradientBackground } from '@library/design/components';
import { layout } from '@library/design/theme';
import { showToast } from '@src/library/toast';

import { LoginHero } from '../components/LoginHero';
import { useAuth } from '../hook';
import { useStyles } from './styles';

const SCREEN_WIDTH = layout.screen.width;
const TAB_CONTENT_WIDTH = SCREEN_WIDTH;
const TAB_BAR_MARGIN = 48; // xlarge (24) * 2
const TAB_WIDTH = (SCREEN_WIDTH - TAB_BAR_MARGIN) / 2;

type AuthTab = 'signin' | 'signup';

function LoginScreen() {
  const { styles, theme } = useStyles();
  const router = useRouter();
  const {
    email,
    password,
    confirmPassword,
    isLoading,
    isLoginFormValid,
    isSignupFormValid,
    setEmail,
    setPassword,
    setConfirmPassword,
    login,
    signup,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<AuthTab>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const tabIndicatorPosition = useSharedValue(0);
  const keyboardHeight = useSharedValue(0);

  useKeyboardHandler({
    onMove: e => {
      'worklet';
      keyboardHeight.value = e.height;
    },
    onEnd: e => {
      'worklet';
      keyboardHeight.value = e.height;
    },
  });

  const handleTabPress = (tab: AuthTab) => {
    const index = tab === 'signin' ? 0 : 1;
    setActiveTab(tab);
    tabIndicatorPosition.value = withTiming(index, { duration: 250 });
    flatListRef.current?.scrollToOffset({ offset: index * TAB_CONTENT_WIDTH, animated: true });
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / TAB_CONTENT_WIDTH);
    const newTab = index === 0 ? 'signin' : 'signup';
    if (newTab !== activeTab) {
      setActiveTab(newTab);
    }
    tabIndicatorPosition.value = offsetX / TAB_CONTENT_WIDTH;
  };

  const animatedIndicatorStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: interpolate(
            tabIndicatorPosition.value,
            [0, 1],
            [0, TAB_WIDTH],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  const animatedBottomSheetStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: -keyboardHeight.value }],
    };
  });

  const handleSignIn = async () => {
    if (!isLoginFormValid) return;

    try {
      await login();
      showToast.success({
        title: 'Welcome back!',
        message: 'Successfully signed in',
      });
      router.replace('/(tabs)/home');
    } catch {
      showToast.error({
        title: 'Sign in failed',
        message: 'Please check your credentials and try again',
      });
    }
  };

  const handleSignUp = async () => {
    if (!isSignupFormValid) return;

    try {
      await signup();
      showToast.success({
        title: 'Welcome!',
        message: 'Account created successfully',
      });
      router.replace('/(tabs)/home');
    } catch {
      showToast.error({
        title: 'Sign up failed',
        message: 'Please try again',
      });
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(prev => !prev);
  };

  const EyeIcon = ({ visible, onPress }: { visible: boolean; onPress: () => void }) => (
    <TouchableOpacity onPress={onPress}>
      <Feather name={visible ? 'eye-off' : 'eye'} size={20} color={theme.colors.text.muted} />
    </TouchableOpacity>
  );

  const renderSignInContent = () => (
    <View style={styles.tabContent}>
      <View style={styles.inputSection}>
        <NestledTextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
      </View>

      <View style={styles.inputSection}>
        <NestledTextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry={!showPassword}
          autoComplete="password"
          rightIcon={<EyeIcon visible={showPassword} onPress={togglePasswordVisibility} />}
        />
      </View>

      <NestledButton
        label="Sign In"
        onPress={handleSignIn}
        loading={isLoading}
        disabled={!isLoginFormValid}
        fullWidth
      />
    </View>
  );

  const renderSignUpContent = () => (
    <View style={styles.tabContent}>
      <View style={styles.inputSection}>
        <NestledTextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
      </View>

      <View style={styles.inputSection}>
        <NestledTextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Create a password"
          secureTextEntry={!showPassword}
          autoComplete="new-password"
          rightIcon={<EyeIcon visible={showPassword} onPress={togglePasswordVisibility} />}
        />
      </View>

      <View style={styles.inputSection}>
        <NestledTextInput
          label="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Re-enter your password"
          secureTextEntry={!showConfirmPassword}
          autoComplete="new-password"
          rightIcon={
            <EyeIcon visible={showConfirmPassword} onPress={toggleConfirmPasswordVisibility} />
          }
        />
      </View>

      <NestledButton
        label="Create Account"
        onPress={handleSignUp}
        loading={isLoading}
        disabled={!isSignupFormValid}
        fullWidth
      />
    </View>
  );

  const tabs = [
    { key: 'signin', content: renderSignInContent() },
    { key: 'signup', content: renderSignUpContent() },
  ];

  return (
    <GradientBackground>
      <View style={styles.container}>
        <View style={styles.topHeader}>
          <NestledText variant="h1" style={styles.heroTitleAccent}>
            Nestled
          </NestledText>
          <View style={styles.decorativeDots}>
            <View style={styles.dotPink100} />
            <View style={styles.dotPink400} />
            <View style={styles.dotPinkAccent} />
            <View style={styles.dotGreen500} />
            <View style={styles.dotGreen700} />
          </View>
        </View>

        <LoginHero />

        <Animated.View style={[styles.bottomSheet, animatedBottomSheetStyle]}>
          <View style={styles.sheetHandle} />

          <View style={styles.tabBar}>
            <Pressable style={styles.tab} onPress={() => handleTabPress('signin')}>
              <NestledText
                variant="body1"
                style={[styles.tabText, activeTab === 'signin' && styles.tabTextActive]}
              >
                Sign In
              </NestledText>
            </Pressable>
            <Pressable style={styles.tab} onPress={() => handleTabPress('signup')}>
              <NestledText
                variant="body1"
                style={[styles.tabText, activeTab === 'signup' && styles.tabTextActive]}
              >
                Sign Up
              </NestledText>
            </Pressable>
            <Animated.View
              style={[styles.tabIndicator, animatedIndicatorStyle]}
              pointerEvents="none"
            />
          </View>

          <FlatList
            ref={flatListRef}
            data={tabs}
            horizontal
            pagingEnabled
            scrollEnabled
            bounces={false}
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            onMomentumScrollEnd={handleScroll}
            scrollEventThrottle={16}
            keyExtractor={item => item.key}
            renderItem={({ item }) => (
              <View style={{ width: TAB_CONTENT_WIDTH }}>{item.content}</View>
            )}
            getItemLayout={(_, index) => ({
              length: TAB_CONTENT_WIDTH,
              offset: TAB_CONTENT_WIDTH * index,
              index,
            })}
          />
        </Animated.View>
      </View>
    </GradientBackground>
  );
}

export default LoginScreen;
