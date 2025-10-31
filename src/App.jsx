import { useState } from "react";
import { motion } from "framer-motion";

// Si tu n'utilises pas shadcn sur StackBlitz, remplace ces imports par des <div> ou des <button>
// sinon, tu peux créer les composants manuellement
export function Card({ children, className }) {
  return (
    <div className={`bg-white rounded-xl shadow ${className || ""}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className }) {
  return <div className={`p-4 ${className || ""}`}>{children}</div>;
}

export function Button({ children, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={`bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition ${className || ""}`}
    >
      {children}
    </button>
  );
}

export default function App() {
  const [selectedMenus, setSelectedMenus] = useState({});
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Élève");
  const [showLogin, setShowLogin] = useState(false);

  const weeks = [
    {
      label: "Semaine actuelle",
      color: "from-green-400 to-green-600",
      days: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"],
    },
    {
      label: "Semaine prochaine",
      color: "from-orange-400 to-orange-600",
      days: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"],
    },
  ];

  const sampleMeals = [
    {
      name: "Salade fraîcheur",
      desc: "Légumes croquants, vinaigrette légère",
      img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    },
    {
      name: "Pâtes à la bolognaise",
      desc: "Sauce maison et parmesan râpé",
      img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
    },
    {
      name: "Poisson grillé",
      desc: "Servi avec riz et citron",
      img: "https://images.unsplash.com/photo-1605475128023-9fefb0a8e51b",
    },
  ];

  const handleSelect = (week, day, meal) => {
    setSelectedMenus((prev) => ({
      ...prev,
      [`${week}-${day}`]: meal,
    }));
  };

  const handleLogin = () => {
    if (name.trim()) {
      setUser({ name, role });
      setShowLogin(true);
    }
  };

  if (!showLogin) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-100 to-blue-300">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-2xl shadow-xl w-80 text-center"
        >
          <img
            src="https://img.icons8.com/fluency/96/restaurant.png"
            alt="Logo Cantine"
            className="mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-blue-700 mb-4">
            Bienvenue à la Cantine de CSM France Bischheim
          </h1>
          <input
            type="text"
            placeholder="Entrez votre nom"
            className="w-full border p-2 rounded mb-3 text-center"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select
            className="w-full border p-2 rounded mb-4 text-center"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option>Élève</option>
            <option>Employé</option>
          </select>
          <Button onClick={handleLogin} className="w-full">
            Se connecter
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-800">
        Bonjour {user.name} 👋 — Sélectionne tes menus 🍽️
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {weeks.map((week, wIndex) => (
          <motion.div
            key={wIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: wIndex * 0.2 }}
            className={`rounded-2xl shadow-lg p-4 bg-gradient-to-br ${week.color}`}
          >
            <h2 className="text-xl font-semibold text-white mb-4 text-center">
              {week.label}
            </h2>

            {week.days.map((day, dIndex) => {
              const meal = sampleMeals[dIndex % sampleMeals.length];
              return (
                <Card key={dIndex} className="mb-4">
                  <CardContent className="flex flex-col md:flex-row items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={meal.img}
                        alt="meal"
                        className="w-20 h-20 rounded-xl object-cover"
                      />
                      <div>
                        <h3 className="font-bold text-gray-800">{meal.name}</h3>
                        <p className="text-gray-600 text-sm">{meal.desc}</p>
                      </div>
                    </div>
                    <Button
                      className="mt-3 md:mt-0"
                      onClick={() => handleSelect(week.label, day, meal.name)}
                    >
                      Choisir
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </motion.div>
        ))}
      </div>

      <div className="mt-10 p-6 bg-white rounded-2xl shadow-md max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold text-center mb-4 text-blue-700">
          Mes choix de menus ✅
        </h2>
        {Object.keys(selectedMenus).length === 0 ? (
          <p className="text-center text-gray-500">
            Aucun menu sélectionné pour le moment.
          </p>
        ) : (
          <ul className="space-y-2">
            {Object.entries(selectedMenus).map(([key, meal]) => (
              <li key={key} className="flex justify-between border-b pb-2">
                <span className="font-medium text-gray-700">{key}</span>
                <span className="text-gray-800">{meal}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

