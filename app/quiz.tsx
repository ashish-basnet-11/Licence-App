import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Modal, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useLanguage } from '../context/LanguageContext';
import allQuestions from '../questions.json';

export default function Quiz() {
    const router = useRouter();
    const { language, toggleLanguage } = useLanguage();

    const [questions, setQuestions] = useState<any[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
    const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes
    const [isStudyMode, setIsStudyMode] = useState(false);
    const [showResult, setShowResult] = useState(false);

    // Setup 20 questions
    useEffect(() => {
        setQuestions(allQuestions.slice(0, 20));
    }, []);

    useEffect(() => {
        if (showResult || timeLeft <= 0) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setShowResult(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [showResult, timeLeft]);

    const handleSelectOption = (index: number) => {
        if (selectedAnswers[currentIndex] !== undefined && isStudyMode) return;
        setSelectedAnswers(prev => ({ ...prev, [currentIndex]: index }));
    };

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            setShowResult(true);
        }
    };

    // Progress Bar Animation
    const progressStyle = useAnimatedStyle(() => {
        const percentage = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;
        return {
            width: withTiming(`${percentage}%`, { duration: 300 }),
        };
    });

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if ("length" in questions && questions.length === 0) return null;

    const currentQ = questions[currentIndex];

    const score = Object.keys(selectedAnswers).reduce((acc, key) => {
        const qIndex = Number(key);
        if (selectedAnswers[qIndex] === questions[qIndex].answerIndex) {
            return acc + 1;
        }
        return acc;
    }, 0);

    const passed = score >= 12;

    const t = {
        en: {
            quiz: "Written Exam",
            studyMode: "Study Mode",
            next: "Next",
            finish: "Finish",
            time: "Time",
            passed: "Passed!",
            failed: "Failed",
            score: "Your Score",
            home: "Back to Dashboard",
        },
        ne: {
            quiz: "लिखित परीक्षा",
            studyMode: "अध्ययन मोड",
            next: "अर्को",
            finish: "समाप्त",
            time: "समय",
            passed: "उत्तीर्ण! बधाई छ",
            failed: "अनुत्तीर्ण",
            score: "तपाईंको अंक",
            home: "ड्यासबोर्ड गन्तव्य",
        }
    }[language];

    return (
        <SafeAreaView className="flex-1 bg-slate-50">
            {/* Header */}
            <View className="flex-row items-center justify-between px-6 py-4 bg-white shadow-sm z-10 border-b border-slate-200">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <Text className="text-[#1E3A8A] font-bold text-lg">←</Text>
                </TouchableOpacity>
                <Text className="text-xl font-extrabold text-[#1E3A8A]">{t.quiz}</Text>
                <TouchableOpacity onPress={toggleLanguage} className="bg-slate-100 px-3 py-1.5 rounded-full">
                    <Text className="text-[#1E3A8A] font-bold">{language === 'en' ? 'नेपाली' : 'English'}</Text>
                </TouchableOpacity>
            </View>

            {/* Info Bar */}
            <View className="flex-row justify-between px-6 py-3 bg-white border-b border-slate-200">
                <TouchableOpacity
                    onPress={() => setIsStudyMode(!isStudyMode)}
                    className={`px-4 py-1.5 rounded-full ${isStudyMode ? 'bg-blue-100 border border-blue-300' : 'bg-slate-100 border border-slate-200'}`}
                >
                    <Text className={`font-bold ${isStudyMode ? 'text-blue-700' : 'text-slate-600'}`}>
                        {t.studyMode}: {isStudyMode ? 'ON' : 'OFF'}
                    </Text>
                </TouchableOpacity>
                <View className="flex-row items-center bg-slate-100 px-4 py-1.5 rounded-full">
                    <Text className="text-slate-500 font-bold mr-2">{t.time}:</Text>
                    <Text className={`font-extrabold text-lg ${timeLeft < 300 ? 'text-red-500' : 'text-[#1E3A8A]'}`}>
                        {formatTime(timeLeft)}
                    </Text>
                </View>
            </View>

            {/* Progress Bar */}
            <View className="h-2 w-full bg-slate-200">
                <Animated.View className="h-full bg-blue-500" style={progressStyle} />
            </View>

            <ScrollView className="flex-1 px-6 pt-6 pb-32">
                <Text className="text-slate-400 font-extrabold mb-3 uppercase tracking-widest text-sm">
                    Question {currentIndex + 1} of {questions.length}
                </Text>
                <Text className="text-2xl font-bold text-slate-800 leading-snug mb-8">
                    {currentQ.question[language]}
                </Text>

                <View className="space-y-4">
                    {currentQ.options[language].map((option: string, i: number) => {
                        const isSelected = selectedAnswers[currentIndex] === i;
                        const isCorrect = currentQ.answerIndex === i;

                        let itemStyle = "bg-white border-2 border-slate-200 shadow-sm";
                        let textStyle = "text-slate-700 font-semibold";

                        if (selectedAnswers[currentIndex] !== undefined && isStudyMode) {
                            if (isCorrect) {
                                itemStyle = "bg-green-50 border-2 border-green-500 shadow-md";
                                textStyle = "text-green-700 font-bold";
                            } else if (isSelected) {
                                itemStyle = "bg-red-50 border-2 border-red-400";
                                textStyle = "text-red-700 font-bold";
                            }
                        } else if (isSelected) {
                            itemStyle = "bg-blue-50 border-2 border-blue-500 shadow-md";
                            textStyle = "text-blue-700 font-bold";
                        }

                        return (
                            <TouchableOpacity
                                key={i}
                                onPress={() => handleSelectOption(i)}
                                className={`w-full rounded-2xl p-5 mb-4 ${itemStyle}`}
                                disabled={selectedAnswers[currentIndex] !== undefined && isStudyMode}
                                activeOpacity={0.7}
                            >
                                <Text className={`text-lg ${textStyle}`}>{option}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
                <View className="h-10" />
            </ScrollView>

            {/* Footer */}
            <View className="absolute bottom-0 w-full px-6 py-4 bg-white border-t border-slate-200 flex-row justify-between items-center pb-8 pt-4 shadow-lg">
                <Text className="text-slate-500 font-bold text-base">
                    Answered: {Object.keys(selectedAnswers).length}/{questions.length}
                </Text>
                <TouchableOpacity
                    onPress={handleNext}
                    className={`px-10 py-4 rounded-full border-b-[4px] ${(currentIndex === questions.length - 1 && Object.keys(selectedAnswers).length === questions.length) ? 'bg-green-500 border-green-700' : 'bg-[#1E3A8A] border-[#172554]'}`}
                    activeOpacity={0.8}
                >
                    <Text className="text-white font-extrabold text-lg">
                        {currentIndex === questions.length - 1 ? t.finish : t.next}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Result Modal */}
            <Modal visible={showResult} animationType="slide" transparent={true}>
                <View className="flex-1 justify-center items-center bg-black/60 p-6">
                    <View className="w-full bg-white rounded-3xl p-8 items-center shadow-2xl">
                        <Text className="text-7xl mb-6">{passed ? '🎉' : '❌'}</Text>
                        <Text className={`text-4xl font-extrabold mb-3 text-center ${passed ? 'text-green-500' : 'text-red-500'}`}>
                            {passed ? t.passed : t.failed}
                        </Text>
                        <Text className="text-slate-500 text-xl text-center mb-8 font-semibold">
                            {t.score}: {score} / {questions.length}
                        </Text>
                        <View className="w-full h-3 bg-slate-100 rounded-full mb-10 overflow-hidden">
                            <View
                                className={`h-full ${passed ? 'bg-green-500' : 'bg-red-500'}`}
                                style={{ width: `${(score / questions.length) * 100}%` }}
                            />
                        </View>
                        <TouchableOpacity
                            onPress={() => router.replace('/home')}
                            className="w-full bg-[#1E3A8A] py-5 rounded-full items-center border-b-[4px] border-[#172554]"
                        >
                            <Text className="text-white font-bold text-xl">{t.home}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

        </SafeAreaView>
    );
}
