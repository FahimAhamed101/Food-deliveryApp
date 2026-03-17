import { useStore } from "@/stores/stores";
import { getUserAvatarUri } from "@/utils/userAvatar";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export const HomeHeader = () => {
  const router = useRouter();
  const { user } = useStore() as any;
  const avatarUri = getUserAvatarUri(user);

  return (
    <View className="flex-row items-center justify-between px-4 pt-2 pb-1 bg-[#F8F8F6]">
      <View className="flex-row items-center gap-3">
        <Image
          source={{ uri: avatarUri }}
          contentFit="cover"
          style={{ width: 44, height: 44, borderRadius: 22 }}
        />
        <View className="max-w-[190px]">
          <Text numberOfLines={1} className="text-[15px] font-semibold text-[#1C1C1C]">
            {user?.name || user?.fullName || "Maria's Kitchen"}
          </Text>
          <View className="flex-row items-center mt-0.5">
            <Ionicons name="location-outline" size={13} color="#A3A3A3" />
            <Text numberOfLines={1} className="text-[11px] text-[#9A9A9A] ml-1">
              {user?.address || "Madhavaram Milk colony..."}
            </Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => router.push("/screens/home/notifications")}
        className="w-10 h-10 bg-white rounded-full items-center justify-center border border-[#EDEDED] shadow-sm relative"
      >
        <Ionicons name="notifications-outline" size={18} color="#595959" />
        <View className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
      </TouchableOpacity>
    </View>
  );
};
