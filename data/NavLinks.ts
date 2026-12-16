export const Navlinks = [
    {
        label: "Boxes by Industry",
        slug: "/industries",
        type: "mega" as const,
        children: [
            {
                items: [
                    { label: "Cosmetic Boxes", slug: "/category/cosmetic-boxes" },
                    { label: "Food Boxes", slug: "/category/food-boxes" },
                    { label: "Bakery Boxes", slug: "/category/bakery-boxes" },
                    { label: "Apparel Boxes", slug: "/category/apparel-boxes" },
                    { label: "CBD Boxes", slug: "/category/cbd-boxes" },
                    { label: "Pet Boxes", slug: "/category/pet-boxes" },
                    { label: "Soap Boxes", slug: "/category/soap-boxes" },
                    { label: "All Industries", slug: "/industries" },
                ],
            },
        ],
    },

    {
        label: "Boxes by Style",
        slug: "/products",
        type: "mega" as const,
        children: [
            {
                items: [
                    { label: "Mailer Boxes", slug: "/category/mailer-boxes" },
                    { label: "Corrugated Boxes", slug: "/category/corrugated-boxes" },
                    { label: "Cardboard Boxes", slug: "/category/cardboard-boxes" },
                    { label: "Kraft Boxes", slug: "/category/kraft-boxes" },
                    { label: "Shapes & Styles", slug: "/category/shapes-styles" },
                    { label: "Mylar Bags", slug: "/category/mylar-bags" },
                    { label: "All Products", slug: "/products" },
                ],
            },
        ],
    },

    {
        label: "Boxes by Material",
        slug: "/products",
        type: "dropdown" as const,
        children: [
            { label: "Corrugated", slug: "/category/corrugated-boxes" },
            { label: "Kraft", slug: "/category/kraft-boxes" },
            { label: "Cardboard", slug: "/category/cardboard-boxes" },
            { label: "Rigid & Luxury", slug: "/category/shapes-styles" },
        ],
    },

    {
        label: "Blog",
        slug: "/blog",
        type: "link" as const,
    },

    {
        label: "Contact Us",
        slug: "/contact-us",
        type: "link" as const,
    },
];

export type NavLink = {
    type: "link";
    label: string;
    slug?: string;
};

export type Dropdown = {
    type: "dropdown";
    slug?: string;
    label: string;
    children: { label: string; slug: string }[];
};

export type MegaMenu = {
    type: "mega";
    slug?: string;
    label: string;
    children: {
        items: {
            label: string;
            slug: string;
        }[];
    }[];
};

export type NavigationItem = NavLink | Dropdown | MegaMenu;
