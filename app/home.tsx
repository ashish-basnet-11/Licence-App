import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useLanguage } from '../context/LanguageContext';

export default function Home() {
    const router = useRouter();
    const { language, toggleLanguage } = useLanguage();

    const content = {
        en: {
            title: "Dashboard",
            writtenExam: "Written Exam",
            writtenDesc: "Practice 50 questions from official syllabus",
            trafficSigns: "Traffic Signs",
            trafficDesc: "Learn all road signals",
            trial3D: "3D Trial Game",
            trialDesc: "Simulator for practical test",
            langToggle: "नेपाली"
        },
        ne: {
            title: "ड्यासबोर्ड",
            writtenExam: "लिखित परीक्षा",
            writtenDesc: "आधिकारिक पाठ्यक्रमबाट ५० प्रश्नहरूको अभ्यास",
            trafficSigns: "ट्राफिक संकेत",
            trafficDesc: "सबै सडक सङ्केतहरू सिक्नुहोस्",
            trial3D: "थ्रीडी ट्रायल गेम",
            trialDesc: "प्रयोगात्मक परीक्षा सिमुलेटर",
            langToggle: "English"
        }
    };

    const t = content[language];

    return (
        <SafeAreaView className="flex-1 bg-slate-50">
            <View className="flex-row justify-between items-center px-6 py-4 bg-white border-b border-slate-200">
                <Text className="text-3xl font-bold text-[#1E3A8A]">{t.title}</Text>
                <TouchableOpacity onPress={toggleLanguage} className="bg-slate-100 px-4 py-2 rounded-xl">
                    <Text className="text-[#1E3A8A] font-bold text-base">{t.langToggle}</Text>
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1 px-6 pt-6">
                <TouchableOpacity
                    onPress={() => router.push('/quiz')}
                    className="bg-[#1E3A8A] rounded-3xl p-6 mb-6 shadow-md border-b-[6px] border-[#172554]"
                    activeOpacity={0.9}
                >
                    <Text className="text-white text-3xl font-extrabold mb-2">{t.writtenExam}</Text>
                    <Text className="text-blue-100 text-lg">{t.writtenDesc}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    className="bg-white border border-slate-200 rounded-3xl p-6 mb-6 shadow-sm border-b-[4px]"
                    activeOpacity={0.7}
                >
                    <Text className="text-[#1E3A8A] text-2xl font-bold mb-2">{t.trafficSigns}</Text>
                    <Text className="text-slate-500 text-lg">{t.trafficDesc}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => router.push('/trial-placeholder')}
                    className="bg-white border border-slate-200 rounded-3xl p-6 mb-6 shadow-sm border-b-[4px]"
                    activeOpacity={0.7}
                >
                    <View>
                        <Text className="text-[#1E3A8A] text-2xl font-bold mb-2">{t.trial3D}</Text>
                        <Text className="text-slate-500 text-lg">{t.trialDesc}</Text>
                    </View>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}
