import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Dimensions, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/useAppStore";

const { width } = Dimensions.get("window");

const slides = [
  {
    key: "1",
    emoji: "🤖",
    title: "Your AI Business Assistant",
    body: "Get instant answers to your business questions anytime, anywhere. From strategy and marketing to finance and operations—your AI is always ready to help.",
  },
  {
    key: "2",
    emoji: "⚡",
    title: "Smarter Decisions, Faster",
    body: "Ask questions, analyze ideas, generate strategies, solve business challenges, and receive personalized recommendations powered by AI.",
  },
  {
    key: "3",
    emoji: "📈",
    title: "Grow Your Business with Confidence",
    body: "Whether you’re launching a startup or scaling a company, your AI assistant helps you make better decisions and stay one step ahead.",
  },
];

export default function Onboarding() {
  const router = useRouter();
  const setHasOnboarded = useAppStore((s) => s.setHasOnboarded);
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);

  const isLast = index === slides.length - 1;

  const goTo = (next: number) => {
    setIndex(next);
    listRef.current?.scrollToOffset({ offset: width * next, animated: true });
  };

  const handleNext = () => {
    if (isLast) {
      setHasOnboarded(true);
      router.replace("/login");
      return;
    }
    goTo(index + 1);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(item) => item.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, i) => ({
          length: width,
          offset: width * i,
          index: i,
        })}
        onMomentumScrollEnd={(e) =>
          setIndex(Math.round(e.nativeEvent.contentOffset.x / width))
        }
        renderItem={({ item }) => (
          <View
            style={{ width }}
            className="flex-1 items-center justify-center px-8"
          >
            <View className="mb-10 h-40 w-40 items-center justify-center rounded-full bg-surface">
              <Text style={{ fontSize: 64 }}>{item.emoji}</Text>
            </View>
            <Text className="mb-4 text-center text-3xl font-bold text-white">
              {item.title}
            </Text>
            <Text className="text-center text-base leading-6 text-muted">
              {item.body}
            </Text>
          </View>
        )}
      />

      <View className="px-8 pb-8">
        <View className="mb-6 flex-row justify-center gap-2">
          {slides.map((slide, i) => (
            <View
              key={slide.key}
              className={`h-2 rounded-full ${
                i === index ? "w-6 bg-primary" : "w-2 bg-border"
              }`}
            />
          ))}
        </View>
        <Button label={isLast ? "Get Started" : "Next"} onPress={handleNext} />
      </View>
    </SafeAreaView>
  );
}
