import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';

export default function TrialPlaceholder() {
    const router = useRouter();
    const { language } = useLanguage();

    const content = {
        en: {
            title: "3D Trial Simulator",
            subtitle: "Coming Soon",
            description: "Experience the ultimate driving test simulator in immersive 3D. Master the figure-8, steep hill climb, and narrow bridges straight from your phone.",
            back: "Go Back"
        },
        ne: {
            title: "थ्रीडी ट्रायल सिमुलेटर",
            subtitle: "चाडै आउँदैछ",
            description: "आफ्नो फोनबाटै थ्रीडीमा वास्तविक ड्राइभिङ परीक्षणको अनुभव लिनुहोस्। 8 घुमाउरो, उकालो, र साँघुरो पुलको अभ्यास गर्नुहोस्।",
            back: "पछाडि जानुहोस्"
        }
    };

    const t = content[language];

    return (
        <SafeAreaView className="flex-1 bg-[#1E3A8A]">
            <View className="flex-1 items-center justify-center p-8">
                <View className="bg-white/10 p-8 rounded-full mb-8">
                    <Text className="text-6xl">🏎️</Text>
                </View>
                <Text className="text-4xl font-extrabold text-white text-center mb-3">{t.title}</Text>
                <Text className="text-xl font-bold text-blue-300 mb-8 uppercase tracking-widest">{t.subtitle}</Text>
                <Text className="text-blue-100 text-center text-lg leading-relaxed mb-12">
                    {t.description}
                </Text>

                <TouchableOpacity
                    onPress={() => router.back()}
                    className="bg-white px-8 py-5 rounded-full shadow-lg border-b-[4px] border-slate-300"
                    activeOpacity={0.8}
                >
                    <Text className="text-[#1E3A8A] font-extrabold text-xl">{t.back}</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
