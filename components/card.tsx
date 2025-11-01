import type { Product } from "@/types/product";
import { Image, Text, View } from "react-native";

export default function Card({ data }: { data: Product }) {
	return (
		<View className="w-[30%] gap-y-2 rounded-xl border border-gray-400 p-2">
			<Image
				source={{ uri: data.thumbnail }}
				className="min-h-32 w-full rounded-lg border-d"
				resizeMode="contain"
			/>
			<Text numberOfLines={1}>{data.title}</Text>
			<Text className="font-bold">${data.price.toLocaleString()}</Text>
			<Text className="text-gray-600 text-sm">📦({data.stock})</Text>
			<Text className="text-gray-600 text-sm">⭐️({data.rating})</Text>
			<Text className="text-gray-600 text-sm">🏷️{data.discountPercentage}%</Text>
		</View>
	);
}
