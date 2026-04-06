export default function Profile() {

    // 🟢 дараа нь backend-аас авна
    const user = {
        name: "Bat-Erdene",
        email: "bat@example.com",
        bookings: [
            { movie: "Avatar 2", date: "2026-03-20" },
            { movie: "Dune 2", date: "2026-03-25" },
        ]
    };

    return (
        <div className="min-h-screen bg-black text-white p-10">

            <h1 className="text-3xl font-bold mb-6">Profile</h1>

            {/* User Info */}
            <div className="bg-white/10 p-6 rounded-xl mb-6">
                <p><span className="font-semibold">Name:</span> {user.name}</p>
                <p><span className="font-semibold">Email:</span> {user.email}</p>
            </div>

            {/* Booking History */}
            <div className="bg-white/10 p-6 rounded-xl">
                <h2 className="text-xl font-semibold mb-4">Booking History</h2>

                {user.bookings.length === 0 ? (
                    <p>No bookings yet.</p>
                ) : (
                    <ul className="space-y-2">
                        {user.bookings.map((b, i) => (
                            <li key={i} className="border-b border-white/20 pb-2">
                                🎬 {b.movie} — {b.date}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}