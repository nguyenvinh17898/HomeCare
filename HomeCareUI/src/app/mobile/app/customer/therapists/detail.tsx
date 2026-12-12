
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    Pressable,
    StyleSheet,
    StatusBar,
    ActivityIndicator,
    Alert,
    Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
    getTherapistById,
    Therapist,
} from '../../../../../../src/service/therapists.api';

const COLORS = {
    primary: '#58B5E7',
    primaryDark: '#347FAF',
    background: '#EAF6FF',
    white: '#FFFFFF',
    text: '#102B54',
    secondary: '#8193AA',
    border: '#D8EBFA',
    orange: '#F4A33A',
    green: '#649251',
};

type Service = {
    id: number;
    name: string;
    prices: Record<number, number>;
};

const SERVICES: Service[] = [
    {
        id: 1,
        name: 'Massage Dáº§u',
        prices: { 60: 500000, 90: 650000, 120: 800000 },
    },
    {
        id: 2,
        name: 'Massage Cá»• Vai GÃ¡y',
        prices: { 60: 500000, 90: 650000, 120: 800000 },
    },
    {
        id: 3,
        name: 'Massage Dáº§u + GiÃ¡c HÆ¡i',
        prices: { 60: 500000, 90: 650000, 120: 800000 },
    },
    {
        id: 4,
        name: 'Massage Aroma',
        prices: { 60: 500000, 90: 650000, 120: 800000 },
    },
    {
        id: 5,
        name: 'Massage KhÃ´ng Dáº§u',
        prices: { 60: 500000, 90: 650000, 120: 800000 },
    },
];

const REVIEWS = [
    {
        id: 1,
        name: 'â€¢â€¢â€¢â€¢â€¢40',
        rating: 5,
        date: '05:08 05/11/2026',
        content: 'ChÆ°a cÃ³ ná»™i dung',
    },
    {
        id: 2,
        name: 'â€¢â€¢â€¢â€¢â€¢31',
        rating: 5,
        date: '03:22 15/10/2026',
        content: 'Good^^ No complain. Very good',
    },
    {
        id: 3,
        name: 'ë´‰',
        rating: 5,
        date: '10:55 23/08/2026',
        content: 'ì•„ì£¼ ì—´ì‹¬ížˆ ìž˜í•˜ë„¤ìš”',
    },
];

const formatPrice = (price: number) =>
    price.toLocaleString('vi-VN') + ' Ä‘';

function ServiceCard({
    service,
    selected,
    onSelect,
}: {
    service: Service;
    selected: number | null;
    onSelect: (service: Service, duration: number) => void;
}) {
    const duration = selected ?? 60;

    return (
        <View style={styles.serviceCard}>
            <Text style={styles.serviceName}>{service.name}</Text>

            <View style={styles.durationRow}>
                {[60, 90, 120].map((minutes) => (
                    <Pressable
                        key={minutes}
                        onPress={() => onSelect(service, minutes)}
                        style={[
                            styles.durationButton,
                            selected === minutes && styles.durationSelected,
                        ]}
                    >
                        <Text
                            style={[
                                styles.durationText,
                                selected === minutes && styles.durationSelectedText,
                            ]}
                        >
                            {minutes} phÃºt
                        </Text>
                    </Pressable>
                ))}
            </View>

            <View style={styles.priceRow}>
                <Text style={styles.price}>
                    {formatPrice(service.prices[duration])}
                </Text>

                <Pressable
                    style={[styles.bookButton, selected !== null && styles.selectedBookButton]}
                    onPress={() => onSelect(service, duration)}
                >
                    <Text style={styles.bookText}>{selected !== null ? 'âœ“' : 'Äáº·t'}</Text>
                </Pressable>
            </View>
        </View>
    );
}

function ReviewCard({
    review,
}: {
    review: (typeof REVIEWS)[number];
}) {
    return (
        <View style={styles.reviewCard}>
            <View style={styles.reviewTop}>
                <View style={styles.avatarCircle}>
                    <Text style={styles.avatarText}>â—</Text>
                </View>

                <View style={{ flex: 1 }}>
                    <Text style={styles.reviewerName}>{review.name}</Text>
                    <Text style={styles.reviewStars}>
                        {'â˜…'.repeat(review.rating)}
                    </Text>
                </View>

                <Text style={styles.reviewDate}>{review.date}</Text>
            </View>

            <Text style={styles.reviewContent}>{review.content}</Text>
        </View>
    );
}

export default function TherapistDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id?: string }>();

    const [therapist, setTherapist] = useState<Therapist | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [favorite, setFavorite] = useState(false);
    const [selectedService, setSelectedService] = useState<{ service: Service; duration: number } | null>(null);

    useEffect(() => {
        let active = true;

        const fetchDetail = async () => {
            try {
                setLoading(true);
                setError(null);

                if (!id) {
                    throw new Error('Thiáº¿u ID ká»¹ thuáº­t viÃªn');
                }

                const data = await getTherapistById(id);

                if (active) {
                    setTherapist(data);
                }
            } catch (err) {
                if (active) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : 'KhÃ´ng thá»ƒ táº£i thÃ´ng tin KTV'
                    );
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchDetail();

        return () => {
            active = false;
        };
    }, [id]);

    const handleBook = (service: Service, duration: number) => setSelectedService({ service, duration });

    const continueToOrder = () => {
        if (!selectedService || !therapist) return;
        router.push({ pathname: "/mobile/app/customer/order", params: {
            service: selectedService.service.name,
            duration: String(selectedService.duration),
            price: String(selectedService.service.prices[selectedService.duration]),
            therapist: therapist.name, avatar: therapist.avatar, rating: String(therapist.rating),
        } });
    };

    const handleShare = async () => {
        if (!therapist) return;
        await Share.share({
            message: `Xem ká»¹ thuáº­t viÃªn ${therapist.name} trÃªn HomeCare`,
        });
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.center}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Äang táº£i thÃ´ng tin...</Text>
            </SafeAreaView>
        );
    }

    if (error || !therapist) {
        return (
            <SafeAreaView style={styles.center}>
                <Text style={styles.errorText}>{error}</Text>
                <Pressable onPress={() => router.back()}>
                    <Text style={styles.backLink}>Quay láº¡i danh sÃ¡ch</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            {/* Header */}
            <View style={styles.header}>
                <Pressable
                    onPress={() => router.replace('/mobile/app/customer/therapists')}
                >
                    <Text style={styles.headerIcon}>â€¹</Text>
                </Pressable>

                <Text style={styles.headerTitle} numberOfLines={1}>
                    {therapist.name}
                </Text>

                <Pressable onPress={() => setFavorite(!favorite)}>
                    <Text style={styles.heart}>
                        {favorite ? 'â™¥' : 'â™¡'}
                    </Text>
                </Pressable>

                <Pressable onPress={handleShare}>
                    <Text style={styles.shareIcon}>â™§</Text>
                </Pressable>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[styles.scrollContent, selectedService && styles.scrollWithOrderBar]}
            >
                {/* Large portrait */}
                <View style={styles.photoContainer}>
                    <Image
                        source={{ uri: therapist.avatar }}
                        style={styles.profileImage}
                        resizeMode="cover"
                    />
                    <View style={styles.photoCounter}>
                        <Text style={styles.photoCounterText}>1/1</Text>
                    </View>
                </View>

                {/* Profile */}
                <Text style={styles.profileName}>
                    {therapist.name}
                </Text>

                <View style={styles.profileMeta}>
                    <Text style={styles.metaText}>
                        â—Ž {therapist.experience} nÄƒm kinh nghiá»‡m
                    </Text>
                    <Text style={styles.metaSeparator}> | </Text>
                    <Text style={styles.ratingText}>
                        â˜… {Number(therapist.rating).toFixed(1)}
                    </Text>
                    <Text style={styles.metaText}>
                        {' '}({therapist.reviewCount} Ä‘Ã¡nh giÃ¡)
                    </Text>
                </View>

                {/* Trust information */}
                <View style={styles.trustBox}>
                    <Text style={styles.shield}>â—†</Text>
                    <View style={styles.trustContent}>
                        <Text style={styles.trustText}>
                            â˜‘ KhÃ´ng máº¥t tiá»n tip, khÃ´ng phÃ­ di chuyá»ƒn
                        </Text>
                        <Text style={styles.trustText}>
                            â˜‘ KhÃ´ng cung cáº¥p dá»‹ch vá»¥ nháº¡y cáº£m
                        </Text>
                    </View>
                </View>

                {/* Description: temporary UI text */}
                <Text style={styles.description}>
                    {therapist.experience} nÄƒm kinh nghiá»‡m trong lÄ©nh vá»±c spa.
                    {'\n'}ChuyÃªn trá»‹ liá»‡u massage, chÄƒm sÃ³c sá»©c khá»e.
                </Text>

                {/* Services */}
                <Text style={styles.sectionTitle}>Dá»‹ch vá»¥ cá»§a tÃ´i</Text>

                {SERVICES.map((service) => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        selected={selectedService?.service.id === service.id ? selectedService.duration : null}
                        onSelect={handleBook}
                    />
                ))}

                {/* Reviews */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>ÄÃ¡nh giÃ¡</Text>
                    <Pressable
                        onPress={() =>
                            Alert.alert('ÄÃ¡nh giÃ¡', 'Äang hiá»ƒn thá»‹ cÃ¡c Ä‘Ã¡nh giÃ¡ máº«u.')
                        }
                    >
                        <Text style={styles.seeAll}>Xem táº¥t cáº£</Text>
                    </Pressable>
                </View>

                <View style={styles.ratingCard}>
                    <View style={styles.ratingSummary}>
                        <Text style={styles.ratingBig}>
                            {Number(therapist.rating).toFixed(1)} / 5
                        </Text>
                        <Text style={styles.ratingStars}>â˜…â˜…â˜…â˜…â˜…</Text>
                        <Text style={styles.ratingCount}>
                            ({therapist.reviewCount} Ä‘Ã¡nh giÃ¡)
                        </Text>
                    </View>

                    <View style={styles.ratingDivider} />

                    <View style={styles.ratingDistribution}>
                        {[
                            { star: 5, percent: 92 },
                            { star: 4, percent: 0 },
                            { star: 3, percent: 8 },
                            { star: 2, percent: 0 },
                            { star: 1, percent: 0 },
                        ].map((item) => (
                            <View key={item.star} style={styles.ratingBarRow}>
                                <Text style={styles.barLabel}>
                                    {item.star} <Text style={styles.barStar}>â˜…</Text>
                                </Text>
                                <View style={styles.barTrack}>
                                    <View
                                        style={[
                                            styles.barFill,
                                            { width: `${item.percent}%` },
                                        ]}
                                    />
                                </View>
                                <Text style={styles.barPercent}>{item.percent}%</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {REVIEWS.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                ))}

                <View style={{ height: 35 }} />
            </ScrollView>
            {selectedService && (
                <View style={styles.orderBar}>
                    <Text style={styles.orderTotal}>Tổng: 1 dịch vụ{'\n'}<Text style={styles.orderPrice}>{formatPrice(selectedService.service.prices[selectedService.duration])}</Text></Text>
                    <Pressable style={styles.orderNowButton} onPress={continueToOrder}>
                        <Text style={styles.orderNowText}>Đặt ngay</Text>
                    </Pressable>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.background,
        padding: 24,
        gap: 14,
    },
    loadingText: { color: COLORS.secondary },
    errorText: { color: '#D9534F', textAlign: 'center' },
    backLink: { color: COLORS.primaryDark, fontWeight: '700' },

    header: {
        height: 72,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 18,
        gap: 18,
    },
    headerIcon: {
        fontSize: 36,
        color: COLORS.text,
    },
    headerTitle: {
        flex: 1,
        fontSize: 19,
        fontWeight: '700',
        color: COLORS.text,
    },
    heart: {
        fontSize: 32,
        color: COLORS.primaryDark,
    },
    shareIcon: {
        fontSize: 29,
        color: COLORS.primaryDark,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 24,
    },

    photoContainer: {
        width: '100%',
        height: 430,
        borderRadius: 0,
        overflow: 'hidden',
        backgroundColor: '#E3EDF4',
        borderWidth: 1.5,
        borderColor: COLORS.white,
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    photoCounter: {
        position: 'absolute',
        right: 14,
        bottom: 14,
        backgroundColor: '#66717C99',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 5,
    },
    photoCounterText: {
        color: COLORS.white,
        fontWeight: '700',
    },

    profileName: {
        fontSize: 27,
        fontWeight: '800',
        color: COLORS.text,
        marginTop: 15,
    },
    profileMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        marginTop: 7,
        marginBottom: 16,
    },
    metaText: { color: COLORS.secondary, fontSize: 13 },
    metaSeparator: { color: COLORS.border },
    ratingText: {
        color: COLORS.orange,
        fontSize: 15,
        fontWeight: '700',
    },

    trustBox: {
        borderWidth: 1.2,
        borderColor: COLORS.primary,
        borderRadius: 24,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: '#E6F5FF',
    },
    shield: {
        fontSize: 30,
        color: COLORS.primary,
    },
    trustContent: { flex: 1, gap: 8 },
    trustText: {
        color: COLORS.text,
        fontSize: 14,
        fontWeight: '500',
    },
    description: {
        fontSize: 14,
        color: COLORS.text,
        lineHeight: 23,
        marginTop: 15,
        marginBottom: 20,
    },

    sectionTitle: {
        fontSize: 23,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: 12,
    },
    serviceCard: {
        backgroundColor: COLORS.white,
        borderRadius: 24,
        paddingHorizontal: 18,
        paddingVertical: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: '#D5EAF8',
        shadowColor: '#91BBD8',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
        elevation: 2,
    },
    serviceName: {
        color: COLORS.text,
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 9,
    },
    durationRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    durationButton: {
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: '#F7FBFF',
    },
    durationSelected: {
        backgroundColor: '#DDF1FF',
        borderColor: COLORS.primary,
    },
    durationText: {
        color: COLORS.text,
        fontSize: 14,
        fontWeight: '600',
    },
    durationSelectedText: {
        color: COLORS.primaryDark,
        fontWeight: '800',
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 9,
    },
    price: {
        color: COLORS.text,
        fontSize: 22,
        fontWeight: '800',
    },
    bookButton: {
        backgroundColor: COLORS.primary,
        minWidth: 76,
        paddingVertical: 7,
        borderRadius: 22,
        alignItems: 'center',
    },
    selectedBookButton: { width: 42, minWidth: 42, height: 42, borderRadius: 21, justifyContent: 'center', paddingVertical: 0 },
    scrollWithOrderBar: { paddingBottom: 110 },
    orderBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 14, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: COLORS.border },
    orderTotal: { color: COLORS.text, fontSize: 13, lineHeight: 22, fontWeight: '600' },
    orderPrice: { fontSize: 18, fontWeight: '800' },
    orderNowButton: { backgroundColor: COLORS.primary, borderRadius: 26, paddingHorizontal: 32, paddingVertical: 13, minWidth: 160, alignItems: 'center' },
    orderNowText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
    bookText: {
        color: COLORS.white,
        fontSize: 15,
        fontWeight: '700',
    },

    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 22,
    },
    seeAll: {
        color: COLORS.primaryDark,
        fontWeight: '700',
        marginBottom: 12,
    },
    ratingCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 22,
        padding: 16,
        marginBottom: 12,
    },
    ratingSummary: {
        width: '35%',
        alignItems: 'center',
    },
    ratingBig: {
        fontSize: 23,
        fontWeight: '800',
        color: COLORS.text,
    },
    ratingStars: {
        color: COLORS.orange,
        fontSize: 17,
        marginTop: 4,
    },
    ratingCount: {
        fontSize: 11,
        color: COLORS.text,
        marginTop: 5,
    },
    ratingDivider: {
        width: 1,
        height: 110,
        backgroundColor: COLORS.border,
        marginHorizontal: 10,
    },
    ratingDistribution: {
        flex: 1,
        gap: 6,
    },
    ratingBarRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
    },
    barLabel: {
        width: 29,
        fontSize: 11,
        color: COLORS.text,
    },
    barStar: { color: COLORS.orange },
    barTrack: {
        flex: 1,
        height: 7,
        backgroundColor: '#EDF2F6',
        borderRadius: 5,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        backgroundColor: COLORS.green,
        borderRadius: 5,
    },
    barPercent: {
        width: 31,
        textAlign: 'right',
        fontSize: 11,
        color: COLORS.text,
    },

    reviewCard: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#D6E6F3',
    },
    reviewTop: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    avatarCircle: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#D5DEE7',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: { color: COLORS.white, fontSize: 23 },
    reviewerName: {
        fontSize: 15,
        fontWeight: '700',
        color: COLORS.text,
    },
    reviewStars: {
        fontSize: 17,
        color: COLORS.orange,
    },
    reviewDate: {
        color: COLORS.secondary,
        fontSize: 10,
    },
    reviewContent: {
        fontSize: 14,
        color: COLORS.text,
        marginTop: 12,
        marginLeft: 52,
    },
});


