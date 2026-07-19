import { useState, useEffect } from 'react';

const cities = [
  'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Ahmedabad', 'Chennai',
  'Kolkata', 'Pune', 'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore',
  'Bhopal', 'Patna', 'Surat', 'Vadodara', 'Chandigarh', 'Coimbatore',
];

const names = [
  'Rohit', 'Priya', 'Aarav', 'Anaya', 'Kabir', 'Ishaan',
  'Sneha', 'Diya', 'Arjun', 'Meera',
];

export default function EnrollmentToast() {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const showToast = () => {
      const city = cities[Math.floor(Math.random() * cities.length)];
      const name = names[Math.floor(Math.random() * names.length)];
      setMessage(<><b>{name}</b> from <b>{city}</b> just enrolled! 🎉</>);
      setVisible(true);
      setTimeout(() => setVisible(false), 6000);
    };

    const initialTimer = setTimeout(() => {
      showToast();
      const interval = setInterval(showToast, 30000);
      return () => clearInterval(interval);
    }, 20000);

    return () => clearTimeout(initialTimer);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 bg-black text-yellow-400 border border-yellow-400 rounded-xl px-4 py-3 shadow-[0_10px_30px_-8px_rgba(250,204,21,0.4)] max-w-xs"
    >
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
