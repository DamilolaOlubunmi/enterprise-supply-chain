export interface InventoryItem{
    id: string;
    name: string;
    sku: string;
    quantity: number;
    location: string;
}

export const MOCK_INVENTORY: InventoryItem[] = [
    {
        id: "1";
        name: "Industrial steel shelving";
        sku: "SHLV-STL-001",
        quantity: 45,
        location: "Aisle 4, Shelf B",
    },
    {
        id: "2",
        name: "Heavy Duty Forklift Battery",
        sku: "BATT-FL-099",
        quantity: 12,
        location: "Aisle 12, Shelf A",
    },
    {
        id: "3",
        name: "Pallet Wrap Roll (Stretch)",
        sku: "WRAP-PLT-05",
        quantity: 120,
        location: "Aisle 2, Shelf D",
    },
];