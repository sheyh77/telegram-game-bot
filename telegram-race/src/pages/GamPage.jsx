import React, { useEffect, useState } from "react";

function GamePage() {
  const [players, setPlayers] = useState([]);
  const [countdown, setCountdown] = useState(5);
  const [user, setUser] = useState(null); // 🔹 Telegram foydalanuvchisi uchun state

  useEffect(() => {
    // Telegram WebApp orqali foydalanuvchini olish
    const tg = window.Telegram.WebApp;
    if (tg?.initDataUnsafe?.user) {
      const userData = tg.initDataUnsafe.user;
      setUser(userData);
    } else {
      console.warn("Foydalanuvchi aniqlanmadi!");
    }
  }, []);

  useEffect(() => {
    // Misol uchun 2ta user qo‘shamiz, biri Telegramdan
    const examplePlayers = [
      { id: 1, name: "Shahriyor", speed: 1 },
    ];
    if (user) {
      examplePlayers.unshift({ id: 0, name: user.first_name, speed: 1 });
    }
    setPlayers(examplePlayers);
  }, [user]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full text-center">
      <h1 className="text-3xl font-bold mb-4">🏁 Poyga Boshlanmoqda</h1>
      {countdown > 0 ? (
        <h2 className="text-2xl mb-4">Boshlanishga: {countdown} soniya</h2>
      ) : (
        <h2 className="text-2xl mb-4">🚗 Go!</h2>
      )}

      <div className="space-y-4">
        {players.map((player) => (
          <div
            key={player.id}
            className="bg-blue-600 rounded-full h-10 w-1/2 mx-auto animate-pulse"
          >
            <span className="block text-center text-white font-semibold">
              {player.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GamePage;