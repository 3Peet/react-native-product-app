import useSort from "@/hooks/sort";
import type { Product } from "@/types/product";
import { fetchProducts } from "@/utils/api";
import { use, useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import Card from "./card";

const productsDataPromise = fetchProducts();

export default function Products() {
	const { products } = use(productsDataPromise);
	const [open, setOpen] = useState(false);
	const [sortBy, setSortBy] = useState(null);
	const [items, setItems] = useState([
		{ label: "Name ↑", value: "title-asc" },
		{ label: "Name ↓", value: "title-desc" },
		{ label: "Price ↑", value: "price-asc" },
		{ label: "Price ↓", value: "price-desc" },
		{ label: "stock ↑", value: "stock-asc" },
		{ label: "stock ↓", value: "stock-desc" },
	]);

	const { requestSort, sortedData } = useSort<Product>(
		products,
		"title",
		"asc",
	);

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		if (!sortBy) return;
		const [sortKey, sortDir] = sortBy?.split("-");
		requestSort(sortKey, sortDir);
	}, [sortBy]);

	return (
		<View className="grid grid-cols-3">
			<DropDownPicker
				open={open}
				value={sortBy}
				items={items}
				setOpen={setOpen}
				setValue={setSortBy}
				setItems={setItems}
				placeholder="Sort by"
				style={{
					borderColor: "#9ca3af",
					marginBottom: 24,
					backgroundColor: undefined,
					borderBlockColor: "#9ca3af",
				}}
			/>
			<FlatList
				data={sortedData}
				numColumns={3}
				renderItem={({ item }) => <Card data={item} />}
				keyExtractor={(item) => item.id.toString()}
				columnWrapperStyle={{
					justifyContent: "flex-start",
					gap: 20,
					paddingRight: 5,
					marginBottom: 10,
				}}
			/>
		</View>
	);
}
