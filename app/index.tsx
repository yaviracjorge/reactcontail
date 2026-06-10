import { Pressable, Text, View } from "react-native";
import "../global.css";

export default function Index() {
  return (
    // flex-1 hace que ocupe toda la pantalla. justify y items lo centran.
    <View className="flex-1 justify-center items-center">
      {/* text-black en modo claro, text-white en modo oscuro (dark:text-white) */}
      <View>
        <Pressable className="bg-red-500 px-4 py-2 rounded">
          <Text className="text-white font-bold">Presioname</Text>
        </Pressable>
      </View>
      <Text className="text-2xl font-bold text-black dark:text-white">
        Hola
      </Text>
    </View>
  );
}
