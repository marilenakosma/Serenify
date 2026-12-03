import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ThemedText from './ThemedText';
import { Confetti } from './SafeConfetti';
import streakImage from "../assets/images/rain.png";
import pointImage from "../assets/images/sun.png";
import { useTranslation } from '../constants/translations';

export function PointsToast({ visible, points = false, title = false, message, onDismiss, duration = 3000, isWarning = false, staticPreview = false }) {
  const slideAnim = useRef(new Animated.Value(staticPreview ? 0 : 150)).current;
  const { t } = useTranslation();

  useEffect(() => {
    if (staticPreview) {
      slideAnim.setValue(0);
      return;
    }

    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 8,
      }).start();

      const timer = setTimeout(() => {
        Animated.timing(slideAnim, {
          toValue: 150,
          duration: 600,
          useNativeDriver: true,
        }).start(() => {
          onDismiss?.();
        });
      }, duration)
      return () => clearTimeout(timer);
    } else {
      slideAnim.setValue(150);
    }
  }, [visible, staticPreview])

  if (!visible) return null;

  return (
    <>

      {visible && !staticPreview && !isWarning && points && (
        <View style={styles.confettiContainer} pointerEvents="none">
          <Confetti />
        </View>
      )}

      <Animated.View
        style={[
          styles.container,
          staticPreview ? styles.staticContainer : {
            transform: [{ translateY: slideAnim }],
          },
          isWarning && styles.warningContainer
        ]}
      >
        <View style={styles.content}>
          <View style={styles.iconCircle}>
            {isWarning ?
              <Image source={streakImage}
                style={styles.image}
                resizeMode="contain"
              /> :
              <Image source={pointImage}
                style={styles.image}
                resizeMode="contain"
              />}

          </View>

          <View style={styles.textContainer}>
            <ThemedText title style={styles.title}>
              {isWarning ? title : message || 'Great Job!'}
            </ThemedText>
            <View style={styles.pointsRow}>
              {isWarning ?
                <ThemedText>
                  {message || 'Great Job!'}
                </ThemedText> :
                points ? (
                  <>
                    <Ionicons name="flash" size={18} color="#FFD700" />
                    <ThemedText style={styles.points}>
                      +{points}
                    </ThemedText>
                  </>
                ) : null}
            </View>
          </View>
        </View>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  confettiContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9998,
  },
  warningContainer: {
    backgroundColor: '#bfe8f7ff',
    //borderColor: '#F57C00',
  },
  image: {
    width: 45,
    height: 40,
  },
  container: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    zIndex: 9999,
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  staticContainer: {
    position: 'relative',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    shadowOpacity: 0.12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFF9E6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  points: {
    fontSize: 15,
    color: '#4CAF50',
  },
});