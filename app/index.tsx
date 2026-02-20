import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';

export default function Onboarding() {
    const router = useRouter();
    const { setLanguage } = useLanguage();

    const handleSelectLanguage = (lang: 'en' | 'ne') => {
        setLanguage(lang);
        router.replace('/home');
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-1 items-center justify-center space-y-12 px-8">
                <View className="items-center">
                    <Text className="text-5xl font-extrabold text-[#1E3A8A] text-center mb-4">License Sathi</Text>
                    <Text className="text-gray-500 mt-2 text-xl text-center leading-loose">
                        First, select your preferred language. {"\n"} पहिले आफ्नो भाषा छान्नुहोस्।
                    </Text>
                </View>

                <View className="w-full space-y-6">
                    <TouchableOpacity
                        onPress={() => handleSelectLanguage('en')}
                        className="w-full bg-[#1E3A8A] rounded-2xl py-5 shadow-lg items-center justify-center border-b-[6px] border-[#172554] mb-4"
                        activeOpacity={0.8}
                    >
                        <Text className="text-white text-2xl font-bold tracking-wide">English</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => handleSelectLanguage('ne')}
                        className="w-full bg-white border-2 border-[#1E3A8A] rounded-2xl py-5 items-center justify-center border-b-[6px]"
                        activeOpacity={0.8}
                    >
                        <Text className="text-[#1E3A8A] text-2xl font-bold tracking-wide">नेपाली</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
