import Products from "@/components/products";
import { Suspense } from "react";
import { Text, View } from "react-native";

export default function Index() {
	return (
		<View className="my-12 p-2">
			<Text className="my-4 font-bold text-3xl">🏡 Product List</Text>
			<Suspense fallback={<Text>Loading...</Text>}>
				<Products />
			</Suspense>
		</View>
	);
}
