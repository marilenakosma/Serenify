import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { useTranslation } from '../constants/translations';
import { useAuthStore } from '../store/authStore';

import BackButton from '../components/BackButton';
import { CustomAlert } from '../components/CustomAlert';
import DailySummary from '../components/DailySummary';
import DashboardHabitCard from '../components/DashboardHabitCard';
import DurationButton from '../components/DurationButton';
import HabitProgressRing from '../components/HabitProgressRing';
import LanguagePicker from '../components/LanguagePicker';
import { PointsToast } from '../components/PointsToast';
import RadarChart from '../components/RadarChart';
import ThemedButton from '../components/ThemedButton';
import ThemedCategory from '../components/ThemedCategory';
import ThemedGoal from '../components/ThemedGoal';
import ThemedInput from '../components/ThemedInput';
import ThemedMood from '../components/ThemedMood';
import ThemedSetting from '../components/ThemedSetting';
import ThemedText from '../components/ThemedText';
import ThemedView from '../components/ThemedView';
import WaterIntakeInput from '../components/WaterIntakeInput';

const TODAY = new Date().toISOString().split('T')[0];

const MOCK_HABITS = [
    {
        id: 'meditation',
        text: 'Morning Meditation',
        icon: 'leaf-outline',
        frequency: 'daily',
        streak: 7,
    },
    {
        id: 'exercise',
        text: 'Daily Stretch',
        icon: 'fitness-outline',
        frequency: 'daily',
        streak: 3,
    },
    {
        id: 'water-intake',
        text: 'Drink Water',
        icon: 'water-outline',
        type: 'incremental',
        target: 2000,
        unit: 'ml',
        frequency: 'daily',
        streak: 5,
    },
];

const MOCK_COMPLETIONS = {
    meditation: { [TODAY]: true },
    exercise: {},
    'water-intake': { [TODAY]: 1250 },
};

const Section = ({ title, children }) => (
    <View style={styles.section}>
        <ThemedText title style={styles.sectionTitle}>
            {title}
        </ThemedText>
        <View style={styles.sectionBody}>{children}</View>
    </View>
);

export default function FigmaShowcase() {
    const { t } = useTranslation();
    const [waterAmount, setWaterAmount] = useState(1250);
    const [activeAlertType, setActiveAlertType] = useState(null);

    // Seed mock completions so DashboardHabitCard shows realistic completed/in-progress states
    useEffect(() => {
        const prevCompletions = useAuthStore.getState().habitCompletions;
        useAuthStore.setState({ habitCompletions: MOCK_COMPLETIONS });
        return () => {
            useAuthStore.setState({ habitCompletions: prevCompletions });
        };
    }, []);

    return (
        <View style={styles.pageWrapper}>
            <ScrollView
                style={styles.mobileCanvas}
                contentContainerStyle={styles.canvasContent}
                showsVerticalScrollIndicator={false}
            >
                <ThemedText title style={styles.pageTitle}>
                    Serenify UI Kit
                </ThemedText>
                <ThemedText style={styles.pageSubtitle}>
                    Mobile Frame (390px) — Ready for html.to.design
                </ThemedText>

                {/* 1. COLOR TOKENS */}
                <Section title="1. Colors (constants/Colors.js)">
                    <View style={styles.swatchGrid}>
                        {Object.entries(Colors).map(([name, hex]) => (
                            <View key={name} style={styles.swatchItem}>
                                <View style={[styles.swatchBox, { backgroundColor: hex }]} />
                                <ThemedText title style={styles.swatchName}>
                                    {name}
                                </ThemedText>
                                <ThemedText style={styles.swatchHex}>{hex}</ThemedText>
                            </View>
                        ))}
                    </View>
                </Section>

                {/* 2. TYPOGRAPHY */}
                <Section title="2. Typography (ThemedText)">
                    <View style={styles.card}>
                        <ThemedText title style={{ fontSize: 24, marginBottom: 6 }}>
                            Title / SemiBold (24px)
                        </ThemedText>
                        <ThemedText title style={{ fontSize: 18, marginBottom: 6 }}>
                            Heading / SemiBold (18px)
                        </ThemedText>
                        <ThemedText style={{ fontSize: 15, marginBottom: 4 }}>
                            Body / Regular (15px) — Calm daily well-being copy
                        </ThemedText>
                        <ThemedText style={{ fontSize: 12, color: '#666' }}>
                            Caption / Regular (12px) — Secondary helper text
                        </ThemedText>
                    </View>
                </Section>

                {/* 3. BUTTONS & NAVIGATION */}
                <Section title="3. Buttons & Navigation">
                    <View style={styles.rowGap}>
                        <BackButton style={{ backgroundColor: 'transparent' }} />
                        <LanguagePicker style={{ position: 'relative', top: 0, right: 0 }} />
                    </View>

                    <ThemedButton style={{ marginTop: 12 }}>
                        <ThemedText title style={{ color: '#fff', fontSize: 16 }}>
                            Primary Button
                        </ThemedText>
                    </ThemedButton>

                    <ThemedButton style={{ marginTop: 10, opacity: 0.6 }} disabled>
                        <ThemedText title style={{ color: '#fff', fontSize: 16 }}>
                            Disabled Button
                        </ThemedText>
                    </ThemedButton>

                    <ThemedButton style={{ marginTop: 10, backgroundColor: Colors.warning }}>
                        <ThemedText title style={{ color: '#fff', fontSize: 16 }}>
                            Warning Button
                        </ThemedText>
                    </ThemedButton>

                    <View style={[styles.rowGap, { marginTop: 14 }]}>
                        <DurationButton duration="5" length="minutes" style={{ flex: 1 }} />
                        <DurationButton duration="10" length="minutes" style={{ flex: 1 }} />
                        <DurationButton text="Custom" style={{ flex: 1 }} />
                    </View>
                </Section>

                {/* 4. INPUTS */}
                <Section title="4. Inputs (ThemedInput)">
                    <ThemedInput placeholder="Default input" value="" style={{ fontFamily: 'MontserratZ-Regular' }} />
                    <ThemedInput
                        placeholder="Filled input"
                        value="marilena@serenify.app"
                        style={{ fontFamily: 'MontserratZ-Regular', marginTop: 10, backgroundColor: '#fff', borderWidth: 1, borderColor: Colors.primary }}
                    />
                    <ThemedInput
                        placeholder="Error state"
                        value="invalid-email"
                        style={{ fontFamily: 'MontserratZ-Regular', marginTop: 10, backgroundColor: '#fff5f5', borderWidth: 1, borderColor: '#ff6b6b' }}
                    />
                </Section>

                {/* 5. PROGRESS RINGS & DAILY SUMMARY */}
                <Section title="5. Progress Rings & Daily Summary">
                    <View style={[styles.card, styles.rowSpaceAround]}>
                        <HabitProgressRing progress={0} size={64} strokeWidth={6} color="#2196F3" />
                        <HabitProgressRing progress={0.45} size={64} strokeWidth={6} color="#FF9800" />
                        <HabitProgressRing progress={0.75} size={64} strokeWidth={6} color={Colors.primary} />
                        <HabitProgressRing progress={1} size={64} strokeWidth={6} color="#4CAF50" />
                    </View>

                    <DailySummary habits={MOCK_HABITS} habitCompletions={MOCK_COMPLETIONS} />
                </Section>

                {/* 6. DASHBOARD HABIT CARDS */}
                <Section title="6. Dashboard Habit Cards">
                    <View style={styles.habitCardWrap}>
                        {MOCK_HABITS.map((habit) => (
                            <DashboardHabitCard
                                key={habit.id}
                                habit={habit}
                                onPress={() => { }}
                                onToggleCompletion={() => { }}
                            />
                        ))}
                    </View>
                </Section>

                {/* 7. GOAL ITEMS */}
                <Section title="7. Goal Rows (ThemedGoal)">
                    <ThemedGoal
                        icon="leaf-outline"
                        text="10 minutes of mindful breathing"
                        category="Mindfulness"
                        points={10}
                        duration="10 min"
                        completed={false}
                    />
                    <ThemedGoal
                        icon="water-outline"
                        text="Drink 8 glasses of water"
                        category="Physical"
                        points={15}
                        duration="Daily"
                        completed={true}
                        color="#2196F3"
                    />
                    <ThemedGoal
                        icon="heart-outline"
                        text="Write 3 things you are grateful for"
                        category="Recommended"
                        points={10}
                        duration="5 min"
                        isRecommendation={true}
                    />
                </Section>

                {/* 8. ACTIVITY CATEGORIES */}
                <Section title="8. Category Tiles (ThemedCategory)">
                    <View style={styles.categoryGrid}>
                        <ThemedCategory
                            image={require('../assets/images/lungs.png')}
                            text="Breathing"
                            style={styles.categoryCard}
                        />
                        <ThemedCategory
                            image={require('../assets/images/sneakers.png')}
                            text="Movement"
                            style={styles.categoryCard}
                        />
                        <ThemedCategory
                            image={require('../assets/images/yoga-master.png')}
                            text="Reflections"
                            style={styles.categoryCard}
                        />
                        <ThemedCategory
                            image={require('../assets/images/first-aid-kit.png')}
                            text="First Aid"
                            style={styles.categoryCard}
                        />
                    </View>
                </Section>

                {/* 9. MOOD CHIPS */}
                <Section title="9. Mood Chips (ThemedMood)">
                    <View style={styles.rowSpaceBetween}>
                        <ThemedMood
                            image={require('../assets/images/storm.png')}
                            text={t('moods.angry')}
                            moodId="angry"
                            isSelected={false}
                        />
                        <ThemedMood
                            image={require('../assets/images/rain.png')}
                            text={t('moods.sad')}
                            moodId="sad"
                            isSelected={false}
                        />
                        <ThemedMood
                            image={require('../assets/images/hail.png')}
                            text={t('moods.neutral')}
                            moodId="neutral"
                            isSelected={false}
                        />
                        <ThemedMood
                            image={require('../assets/images/overcast.png')}
                            text={t('moods.good')}
                            moodId="good"
                            isSelected={false}
                        />
                        <ThemedMood
                            image={require('../assets/images/sun.png')}
                            text={t('moods.happy')}
                            moodId="happy"
                            isSelected={true}
                        />
                    </View>
                </Section>

                {/* 10. SETTINGS ROWS */}
                <Section title="10. Settings Rows (ThemedSetting)">
                    <View style={{ gap: 10 }}>
                        <ThemedSetting name="person-outline" text="Edit Profile" onPress={() => { }} />
                        <ThemedSetting name="notifications-outline" text="Reminders" onPress={() => { }} />
                        <ThemedSetting name="log-out-outline" text="Log Out" isLogout onPress={() => { }} />
                    </View>
                </Section>

                {/* 11. WATER INTAKE WIDGET */}
                <Section title="11. Water Intake Widget">
                    <WaterIntakeInput
                        currentAmount={waterAmount}
                        target={2000}
                        onUpdate={setWaterAmount}
                    />
                </Section>

                {/* 12. RADAR CHART (SVG) */}
                <Section title="12. Radar Chart (SVG)">
                    <RadarChart />
                </Section>

                {/* 13. POINTS TOAST (STANDARD & STREAK LOST) */}
                <Section title="13. Points Toast (Points Earned & Streak Lost)">
                    <View style={{ gap: 14 }}>
                        <PointsToast
                            visible={true}
                            staticPreview={true}
                            points={10}
                            message={t('habits.completionMessage')}
                            isWarning={false}
                        />
                        <PointsToast
                            visible={true}
                            staticPreview={true}
                            isWarning={true}
                            title={t('habits.foundation.streakLost')}
                            message={t('habits.foundation.streakLostMessage')}
                        />
                    </View>
                </Section>

                {/* 14. CUSTOM ALERT PREVIEW TRIGGERS */}
                <Section title="14. Custom Alerts (Tap to Preview Modal)">
                    <View style={styles.rowGap}>
                        {['info', 'success', 'warning', 'error'].map((type) => (
                            <ThemedButton
                                key={type}
                                onPress={() => setActiveAlertType(type)}
                                style={{ flex: 1, padding: 10 }}
                            >
                                <ThemedText title style={{ color: '#fff', fontSize: 12 }}>
                                    {type}
                                </ThemedText>
                            </ThemedButton>
                        ))}
                    </View>
                </Section>
            </ScrollView>

            {activeAlertType && (
                <CustomAlert
                    type={activeAlertType}
                    title={`${activeAlertType.toUpperCase()} Alert`}
                    message="Sample alert message for Figma preview."
                    showCancel={activeAlertType === 'warning'}
                    onConfirm={() => setActiveAlertType(null)}
                    onClose={() => setActiveAlertType(null)}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    pageWrapper: {
        flex: 1,
        backgroundColor: '#eef2eb',
        alignItems: 'center',
    },
    mobileCanvas: {
        width: '100%',
        maxWidth: 390,
        backgroundColor: Colors.background,
    },
    canvasContent: {
        padding: 16,
        paddingBottom: 60,
    },
    pageTitle: {
        fontSize: 26,
        textAlign: 'center',
        marginTop: 8,
    },
    pageSubtitle: {
        fontSize: 12,
        textAlign: 'center',
        color: '#555',
        marginBottom: 20,
    },
    section: {
        marginBottom: 28,
    },
    sectionTitle: {
        fontSize: 16,
        marginBottom: 10,
        color: Colors.title,
    },
    sectionBody: {
        width: '100%',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
    },
    swatchGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    swatchItem: {
        width: '30%',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 8,
        alignItems: 'center',
    },
    swatchBox: {
        width: '100%',
        height: 36,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        marginBottom: 6,
    },
    swatchName: {
        fontSize: 10,
        textAlign: 'center',
    },
    swatchHex: {
        fontSize: 10,
        color: '#666',
    },
    rowGap: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    rowSpaceAround: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    rowSpaceBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    habitCardWrap: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'space-between',
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'space-between',
    },
    categoryCard: {
        width: '47%',
    },
});