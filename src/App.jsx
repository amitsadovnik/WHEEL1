import { useState, useRef } from "react";
import { motion } from "framer-motion";

const tasks = [
  `תכיני סרטון קצר בו את מספרת איך את חושבת שיהיה לך לגלוש אחרי 25 שנים.
אנחנו נצפה בסרטון הזה בדרך חזרה ונראה אם הציפיות שלך תאמו את מה שקרה.`,
  `תלמדי אותי שיר או פזמון פשוט ברוסית מבלי לשמוע את השיר.
אני צריך להתאמן עליו איתך ולנסות לשיר אותו בפעם הראשונה כשהשיר מתנגן ברקע.`,
  `אני מלמד אותך שיר בעברית, את מתאמנת עליו מבלי לשמוע אותו
ומנסה לשיר אותו בפעם הראשונה כשהוא מתנגן.`,
  `תשימי את הדבר הכי עיראקי שלי בתוך הדבר הכי שובב שלך.`,
  `תצעקי (ברוסית) מחוץ לחלון את הסוד הכי גדול שלך.`,
  `את בוחרת תמונה אחת בטלפון שלך — ואני צריך להמציא עליה “אגדה”.
סיפור דמיוני, מצחיק או דרמטי, איך התמונה הזאת נוצרה.
אחר-כך את נותנת ציון.`,
  `את צריכה לספר 2 סיפורים — אחד אמת ואחד שקר.
אני צריך לזהות מה אמת ומה שקר.
ואז הפוך — אני אומר 2 סיפורים ואת צריכה לזהות.`,
  `תלמדי להגיד באיטלקית "אנחנו נוסעים לעשות סקי"
ותגידי את זה למישהו כשנעצור ברמזור.`,
  `תכיני לי שיר ב-SONU.
תבחרי ז'אנר, תכתבי מילים, תספרי על מה שתרצי —
יכול להיות סיפור קטן עלינו, יכול להיות משהו דמיוני,
יכולה להשתמש בכמה שפות.`,
  `תסבירי לי על
Higher Order Functions
וגם Higher Order Component`
];

export default function App() {
  const [screen, setScreen] = useState("start");
  const [used, setUsed] = useState([]);
  const [currentTask, setCurrentTask] = useState("");
  const [spinning, setSpinning] = useState(false);
  const wheelRef = useRef(null);

  const spinDurationMs = 5000;

  const spinWheel = () => {
    if (spinning) return;
    const remaining = tasks.filter((t) => !used.includes(t));
    if (remaining.length === 0) {
      setScreen("done");
      return;
    }

    setSpinning(true);
    const choice = remaining[Math.floor(Math.random() * remaining.length)];
    const extraSpins = 6 + Math.floor(Math.random() * 4);
    const randomOffset = Math.floor(Math.random() * 360);
    const finalDeg = extraSpins * 360 + randomOffset;

    if (wheelRef.current) {
      wheelRef.current.style.transition = `transform ${spinDurationMs}ms cubic-bezier(0.25, 0.1, 0.25, 1)`;
      wheelRef.current.style.transform = `rotate(${finalDeg}deg)`;
    }

    setTimeout(() => {
      setCurrentTask(choice);
      setUsed((u) => [...u, choice]);
      setSpinning(false);
      setScreen("task");
      setTimeout(() => {
        if (wheelRef.current) {
          wheelRef.current.style.transition = "none";
          wheelRef.current.style.transform = `rotate(${finalDeg % 360}deg)`;
        }
      }, 100);
    }, spinDurationMs + 200);
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      {screen === "start" && (
        <div className="max-w-xl text-center space-y-6">
          <h1 className="text-3xl font-bold text-pink-400">MOOOOWWWWTEK</h1>
          <pre className="text-left whitespace-pre-wrap text-lg leading-relaxed bg-gray-900 p-4 rounded-lg">
{`"חשבת שנוותר על אפליקציות אה..... 
עד שאת באה לעשות איתי סקי חשבת שנוותר על אפליקציות??????
בואי נראה איך תתמודדי עם המשימות הבאות 
MOOOOWWWWTEK"`}
          </pre>
          <button
            onClick={() => setScreen("wheel")}
            className="px-6 py-3 bg-pink-500 rounded-2xl text-xl font-semibold shadow-lg hover:bg-pink-600 transition"
          >
            קדימה!
          </button>
        </div>
      )}

      {screen === "wheel" && (
        <div className="text-center space-y-8">
          <h2 className="text-2xl font-bold">סובבי את הגלגל!</h2>
          <div className="relative mx-auto w-64 h-64 flex items-center justify-center">
            <div
              ref={wheelRef}
              className="w-64 h-64 rounded-full shadow-2xl flex items-center justify-center"
              style={{ background: 'conic-gradient(from 0deg, #ff6bcb, #8b5cf6, #4fd1c5, #ffd166, #ff6bcb)' }}
            >
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-6xl">🎡</div>
              </div>
            </div>
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-2xl">🔻</div>
          </div>
          <button
            onClick={spinWheel}
            disabled={spinning}
            className={`px-6 py-3 rounded-2xl text-lg font-semibold shadow-lg transition ${spinning ? 'bg-gray-600' : 'bg-purple-500 hover:bg-purple-600'}`}
          >
            {spinning ? 'מסתובב...' : 'סובבי'}
          </button>
          <div className="text-sm text-gray-400">
            נשארו {tasks.length - used.length} משימות
          </div>
        </div>
      )}

      {screen === "task" && (
        <div className="max-w-xl text-center space-y-6">
          <h2 className="text-2xl font-bold text-pink-400">המשימה שלך</h2>
          <div className="bg-gray-900 p-6 rounded-xl text-right whitespace-pre-wrap leading-relaxed text-xl">{currentTask}</div>
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={() => setScreen("wheel")}
              className="px-6 py-3 bg-pink-500 rounded-2xl text-lg font-semibold shadow-lg hover:bg-pink-600 transition"
            >
              הבא
            </button>
            <button
              onClick={() => {
                const remaining = tasks.filter((t) => !used.includes(t));
                if (remaining.length === 0) setScreen('done');
                else setScreen('wheel');
              }}
              className="px-6 py-3 bg-gray-700 rounded-2xl text-lg font-semibold shadow-lg hover:bg-gray-600 transition"
            >
              סגור
            </button>
          </div>
          <div className="text-sm text-gray-400">בוצעו: {used.length} / {tasks.length}</div>
        </div>
      )}

      {screen === "done" && (
        <div className="max-w-xl text-center space-y-6">
          <h1 className="text-3xl font-bold text-green-400">כל הכבודד!!!</h1>
          <p className="text-xl leading-relaxed">הצלחת את כל המשימות!!!\nמגיעה לך פרס כי את מלדייץ!!!!!</p>
          <button onClick={() => { setUsed([]); setCurrentTask(''); setScreen('start'); }} className="px-6 py-3 bg-pink-500 rounded-2xl text-lg font-semibold shadow-lg hover:bg-pink-600 transition">שחק שוב</button>
        </div>
      )}
    </div>
  );
}
