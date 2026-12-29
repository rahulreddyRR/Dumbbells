import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Theme } from '../../theme';
import { Button } from '../common/Button';
import { CardioTimer, formatClock, pauseTimer, secondsLeft, startTimer } from '../../utils/cardio';

interface Props {
    name: string;
    timer: CardioTimer;
    onChange: (timer: CardioTimer) => void;
    onComplete: () => void;
}

export const CardioView = ({ name, timer, onChange, onComplete }: Props) => {
    const [now, setNow] = useState(Date.now());
    const completed = useRef(false);
    const running = timer.endTime !== null;
    const left = secondsLeft(timer, now);

    useEffect(() => {
        if (!running) return;
        setNow(Date.now());
        const interval = setInterval(() => setNow(Date.now()), 500);
        return () => clearInterval(interval);
    }, [running]);

    useEffect(() => {
        if (running && left === 0 && !completed.current) {
            completed.current = true;
            onComplete();
        }
    }, [running, left, onComplete]);

    const toggle = () => {
        const time = Date.now();
        setNow(time);
        onChange(running ? pauseTimer(timer, time) : startTimer(timer, time));
    };

    return (
        <View style={styles.container}>
            <View style={styles.iconCircle}>
                <Ionicons name="walk" size={96} color={Theme.colors.primary} />
            </View>
            <Text style={styles.title}>{name}</Text>
            <Text style={styles.clock}>{formatClock(left)}</Text>
            <Button
                testID="cardio-toggle"
                title={running ? 'Pause' : 'Start Timer'}
                onPress={toggle}
                variant="secondary"
                style={styles.toggle}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconCircle: {
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: 'rgba(212, 255, 0, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Theme.spacing.l,
    },
    title: {
        color: Theme.colors.white,
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: Theme.spacing.s,
    },
    clock: {
        color: Theme.colors.white,
        fontSize: 64,
        fontWeight: 'bold',
        fontVariant: ['tabular-nums'],
        marginBottom: Theme.spacing.l,
    },
    toggle: {
        alignSelf: 'stretch',
    },
});
