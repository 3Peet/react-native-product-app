import { useMemo, useState } from "react";

type SortDirection = "asc" | "desc";

const useSort = <T,>(
	data: T[],
	defaultSortKey: keyof T,
	defaultSortDirection?: SortDirection,
) => {
	const [sortKey, setSortKey] = useState<keyof T>(defaultSortKey);
	const [sortDirection, setSortDirection] = useState<SortDirection>(
		defaultSortDirection ?? "asc",
	);

	const sortedData = useMemo(() => {
		if (!sortKey || !data) return data;

		const sorted = [...data].sort((a, b) => {
			const aValue = a[sortKey];
			const bValue = b[sortKey];

			if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
			if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
			return 0;
		});

		return sorted;
	}, [data, sortKey, sortDirection]);

	const requestSort = (key: string, dir?: SortDirection) => {
		if (sortKey === key) {
			setSortDirection((prevDirection) => {
				if (prevDirection === "asc") return "desc";
				if (prevDirection === "desc") return "asc"; // Or 'none' to remove sorting
				return "asc";
			});
		} else {
			setSortKey(key as keyof T);
			setSortDirection(dir ?? "asc");
		}
	};

	return { sortedData, sortKey, sortDirection, requestSort };
};

export default useSort;
