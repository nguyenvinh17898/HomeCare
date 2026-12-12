
import React from 'react';
import {
    View,
    Text,
    Pressable,
    StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type TabKey = 'home' | 'activity' | 'promotion' | 'account';

type BottomNavProps = {
    activeTab: TabKey;
};

const COLORS = {
    primary: '#75B9E8',
    primaryDark: '#286A9F',
    background: '#FFFFFF',
    inactive: '#8193AA',
    border: '#D8EBFA',
};

const NAV_ITEMS: {
    key: TabKey;
    label: string;
    icon: string;
    route?: string;
}[] = [
        {
            key: 'home',
            label: 'Khám phá',
            icon: '⌂',
            route: '/mobile/app/customer/home',
        },
        {
            key: 'activity',
            label: 'Hoạt động',
            icon: '◷',
        },
        {
            key: 'promotion',
            label: 'Ưu đãi',
            icon: '%',
        },
        {
            key: 'account',
            label: 'Tài khoản',
            icon: '♙',
            route: '/mobile/app/customer/account',
        },
    ];

export default function BottomNav({
    activeTab,
}: BottomNavProps) {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const handleNavigate = (item: typeof NAV_ITEMS[number]) => {
        if (item.key === activeTab || !item.route) {
            return;
        }

        if (item.key === 'account') {
            router.replace('/mobile/app/customer/account');
            return;
        }

        if (item.key === 'home') {
            router.replace('/mobile/app/customer/home');
        }
    };

    return (
        <View
            style={[
                styles.container,
                { paddingBottom: Math.max(insets.bottom, 8) },
            ]}
        >
            {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.key;

                return (
                    <Pressable
                        key={item.key}
                        onPress={() => handleNavigate(item)}
                        style={styles.navItem}
                    >
                        <Text
                            style={[
                                styles.icon,
                                isActive && styles.active,
                            ]}
                        >
                            {item.icon}
                        </Text>

                        <Text
                            style={[
                                styles.label,
                                isActive && styles.active,
                            ]}
                        >
                            {item.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: COLORS.background,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: 10,
        minHeight: 65,
    },

    navItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
    },

    icon: {
        fontSize: 27,
        color: COLORS.inactive,
    },

    label: {
        fontSize: 12,
        color: COLORS.inactive,
    },

    active: {
        color: COLORS.primaryDark,
        fontWeight: '700',
    },
});
