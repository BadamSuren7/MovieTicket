import { useLang } from "../context/LanguageContext";

export default function Footer() {
    const { t } = useLang();

    const sections = [
        {
            title: t("Movies", "Кинонууд"),
            links: [
                t("Now Showing", "Одоо үзүүлж байна"),
                t("Coming Soon", "Удахгүй гарах"),
                t("Top Rated", "Шилдэг кинонууд"),
                t("Genres", "Төрлүүд"),
            ],
        },
        {
            title: t("Support", "Тусламж"),
            links: ["FAQ", t("Contact Us", "Холбоо барих"), t("Privacy Policy", "Нууцлалын бодлого"), t("Terms of Service", "Үйлчилгээний нөхцөл")],
        },
        {
            title: t("Follow Us", "Биднийг дага"),
            links: ["Facebook", "Twitter", "Instagram", "YouTube"],
        },
    ];

    return (
        <footer className="bg-[#0a0a0f] border-t border-white/10 px-4 md:px-10 py-10 md:py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
                {/* Лого + тайлбар */}
                <div className="col-span-2 md:col-span-1">
                    <div className="text-white text-2xl font-bold mb-3">
                        <span style={{
                            background: "linear-gradient(to right, #c026d3, #ec4899)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent"
                        }}>C</span>ineVault
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        {t(
                            "Discover the best movies all in one place.",
                            "Шилдэг киног нэг дороос олж үзээрэй."
                        )}
                    </p>
                </div>

                {sections.map((section) => (
                    <div key={section.title}>
                        <h4 className="text-white font-semibold text-sm mb-4">{section.title}</h4>
                        {section.links.map((link) => (
                            <a key={link} href="#"
                                className="block text-gray-500 hover:text-white text-sm mb-2 transition-colors">
                                {link}
                            </a>
                        ))}
                    </div>
                ))}
            </div>

            <div className="border-t border-white/10 pt-6 text-center">
                <p className="text-gray-600 text-sm">
                    © 2025 CineVault. {t("All rights reserved.", "Бүх эрх хуулиар хамгаалагдсан.")}
                </p>
            </div>
        </footer>
    );
}