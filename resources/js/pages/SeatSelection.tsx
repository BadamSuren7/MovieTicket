import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLang } from "../context/LanguageContext";

const timings = ["06:30", "09:30", "12:00", "04:30", "08:00"];
const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
const seatsPerRow = 18;
const bookedSeats = ["C-5", "C-8", "D-5", "D-6"];

export default function SeatSelection() {
    const { t } = useLang();
    const [selectedTime, setSelectedTime] = useState(0);
    const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

    const toggleSeat = (seatId: string) => {
        if (bookedSeats.includes(seatId)) return;
        setSelectedSeats((prev) =>
            prev.includes(seatId)
                ? prev.filter((s) => s !== seatId)
                : [...prev, seatId]
        );
    };

    const getSeatStatus = (seatId: string) => {
        if (bookedSeats.includes(seatId)) return "booked";
        if (selectedSeats.includes(seatId)) return "selected";
        return "available";
    };

    const getSeatStyle = (status: string) => {
        if (status === "booked") return { background: "#7f1d1d", cursor: "not-allowed" };
        if (status === "selected") return { background: "linear-gradient(to bottom, #e8192c, #ec4899)", cursor: "pointer" };
        return { background: "rgba(255,255,255,0.08)", cursor: "pointer" };
    };

    return (
        <div className="bg-black min-h-screen">
            <Navbar />

            <div className="pt-20 md:pt-24 pb-16">
                <div className="flex flex-col lg:flex-row gap-6 px-4 md:px-8">

                    {/* Available Timings */}
                    <div className="w-full lg:w-48 flex-shrink-0">
                        <div className="bg-[#1a0a0f] border border-white/10 rounded-2xl p-5">
                            <h3 className="text-white text-sm font-semibold mb-4">
                                {t("Available Timings", "Боломжит цагууд")}
                            </h3>

                            {/* Mobile: horizontal scroll */}
                            <div className="flex lg:flex-col gap-2 overflow-x-auto pb-1 lg:pb-0"
                                style={{ scrollbarWidth: "none" }}>
                                {timings.map((time, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedTime(i)}
                                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all cursor-pointer flex-shrink-0"
                                        style={selectedTime === i
                                            ? { background: "linear-gradient(to right, #e8192c, #ec4899)", color: "white" }
                                            : { background: "rgba(255,255,255,0.05)", color: "#9ca3af" }
                                        }
                                    >
                                        <span>⏰</span>
                                        {time}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Seat Selection */}
                    <div className="flex-1 flex flex-col items-center">
                        <h2 className="text-white text-2xl md:text-3xl font-bold mb-6 md:mb-8">
                            {t("Select Your Seat", "Суудлаа сонгоорой")}
                        </h2>

                        {/* Screen */}
                        <div className="w-full max-w-xl mb-6 md:mb-8">
                            <div
                                className="w-full h-2 rounded-full mb-1"
                                style={{ background: "linear-gradient(to right, transparent, #e8192c, transparent)" }}
                            />
                            <p className="text-gray-500 text-xs text-center tracking-widest">
                                {t("SCREEN SIDE", "ДЭЛГЭЦНИЙ ТАЛ")}
                            </p>
                        </div>

                        {/* Seats */}
                        <div className="w-full max-w-xl mb-8 overflow-x-auto"
                            style={{ scrollbarWidth: "none" }}>
                            <div className="min-w-[320px]">
                                {rows.map((row) => (
                                    <div key={row} className="flex items-center gap-1 mb-1.5">
                                        <span className="text-gray-500 text-xs w-4 flex-shrink-0">{row}</span>
                                        <div className="flex gap-1 flex-1 justify-center">
                                            {Array.from({ length: seatsPerRow }, (_, i) => {
                                                const seatId = `${row}-${i + 1}`;
                                                const status = getSeatStatus(seatId);
                                                return (
                                                    <button
                                                        key={seatId}
                                                        onClick={() => toggleSeat(seatId)}
                                                        className="w-5 h-5 md:w-7 md:h-7 rounded-md transition-all hover:scale-110"
                                                        style={getSeatStyle(status)}
                                                        title={seatId}
                                                    />
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}

                                {/* Seat number labels */}
                                <div className="flex gap-1 mt-2 justify-center pl-5">
                                    {Array.from({ length: seatsPerRow }, (_, i) => (
                                        <span key={i} className="w-5 md:w-7 text-center text-gray-600 text-xs">
                                            {i + 1}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex items-center gap-4 md:gap-8 mb-6 md:mb-8 flex-wrap justify-center">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 md:w-5 md:h-5 rounded bg-white/10" />
                                <span className="text-gray-400 text-xs">{t("Available", "Боломжтой")}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 md:w-5 md:h-5 rounded"
                                    style={{ background: "linear-gradient(to bottom, #e8192c, #ec4899)" }} />
                                <span className="text-gray-400 text-xs">{t("Selected", "Сонгосон")}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 md:w-5 md:h-5 rounded bg-red-900" />
                                <span className="text-gray-400 text-xs">{t("Booked", "Захиалагдсан")}</span>
                            </div>
                        </div>

                        {/* Selected info */}
                        {selectedSeats.length > 0 && (
                            <div className="mb-6 text-center px-4">
                                <p className="text-gray-400 text-sm mb-1">
                                    {t("Selected seats:", "Сонгосон суудал:")}
                                    <span className="text-white font-semibold ml-1">
                                        {selectedSeats.join(", ")}
                                    </span>
                                </p>
                                <p className="text-gray-400 text-sm">
                                    {t("Total:", "Нийт:")}
                                    <span className="text-pink-400 font-semibold ml-1">
                                        {selectedSeats.length} {t("seats", "суудал")}
                                    </span>
                                </p>
                            </div>
                        )}

                        {/* Proceed to checkout */}
                        <button
                            disabled={selectedSeats.length === 0}
                            className="text-white font-semibold px-8 md:px-12 py-3 md:py-4 rounded-full hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-40 text-sm md:text-base"
                            style={{ background: "linear-gradient(to right, #e8192c, #ec4899)" }}
                        >
                            {t("Proceed to checkout", "Төлбөр хийх")} →
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}