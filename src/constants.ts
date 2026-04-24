
import { Design, ColorOption } from './types';

export const COLORS: ColorOption[] = [
  { name: 'Black', value: 'black', hex: '#111111' },
  { name: 'White', value: 'white', hex: '#FFFFFF' },
  { name: 'Navy Blue', value: 'navy', hex: '#002366' },
  { name: 'RED', value: 'red', hex: '#D32F2F' },
  { name: 'Green', value: 'green', hex: '#2E7D32' },
  { name: 'Grey', value: 'gray', hex: '#9E9E9E' },
];

export const DESIGNS: Design[] = [
  // Motivational
  { id: 'm1', name: 'Stay Hungry', category: 'Motivational', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=m1' },
  { id: 'm2', name: 'Keep Going', category: 'Motivational', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=m2' },
  { id: 'm3', name: 'Dream Big', category: 'Motivational', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=m3' },
  { id: 'm4', name: 'Focus', category: 'Motivational', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=m4' },
  { id: 'm5', name: 'Limitless', category: 'Motivational', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=m5' },
  { id: 'm6', name: 'Never Settle', category: 'Motivational', image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=400' },
  { id: 'm7', name: 'Growth Mindset', category: 'Motivational', image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=400' },
  { id: 'm8', name: 'Stay Focused', category: 'Motivational', image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=400' },
  
  // Funny
  { id: 'f1', name: 'Error 404', category: 'Funny', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=f1' },
  { id: 'f2', name: 'Coffee First', category: 'Funny', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=f2' },
  { id: 'f3', name: 'Not Today', category: 'Funny', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=f3' },
  { id: 'f4', name: 'Sarcasm Loading', category: 'Funny', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=f4' },
  { id: 'f5', name: 'Lazy Mode', category: 'Funny', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=f5' },
  { id: 'f6', name: 'Loading Brain', category: 'Funny', image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=400' },
  { id: 'f7', name: 'Coffee Monster', category: 'Funny', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400' },
  { id: 'f8', name: 'Sarcasm Expert', category: 'Funny', image: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=400' },

  // Minimal
  { id: 'min1', name: 'Circle', category: 'Minimal', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=min1' },
  { id: 'min2', name: 'Triangle', category: 'Minimal', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=min2' },
  { id: 'min3', name: 'Wave', category: 'Minimal', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=min3' },
  { id: 'min4', name: 'Dot', category: 'Minimal', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=min4' },
  { id: 'min5', name: 'Line', category: 'Minimal', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=min5' },
  { id: 'min6', name: 'Single Line Face', category: 'Minimal', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=400' },
  { id: 'min7', name: 'Geometric Peak', category: 'Minimal', image: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=400' },
  { id: 'min8', name: 'Zen Circle', category: 'Minimal', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=400' },

  // Trendy
  { id: 't1', name: 'Cyberpunk', category: 'Trendy', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=t1' },
  { id: 't2', name: 'Retro Wave', category: 'Trendy', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=t2' },
  { id: 't3', name: 'Abstract', category: 'Trendy', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=t3' },
  { id: 't4', name: 'Neon Soul', category: 'Trendy', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=t4' },
  { id: 't5', name: 'Urban Flow', category: 'Trendy', image: 'https://api.dicebear.com/7.x/shapes/svg?seed=t5' },
  { id: 't6', name: 'Cyber Street', category: 'Trendy', image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400' },
  { id: 't7', name: 'Urban Glitch', category: 'Trendy', image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=400' },
  { id: 't8', name: 'Neon Tokyo', category: 'Trendy', image: 'https://images.unsplash.com/photo-1540959733332-e94e270b4052?auto=format&fit=crop&q=80&w=400' },
  
  // Teetales Originals
  { id: 'tt1', name: 'Teetales Vibe 1', category: 'Trendy', image: '/designs/teetales-1.png' },
  { id: 'tt2', name: 'Teetales Vibe 2', category: 'Trendy', image: '/designs/teetales-2.png' },
  { id: 'tt3', name: 'Teetales Vibe 3', category: 'Trendy', image: '/designs/teetales-3.png' },
  { id: 'tt4', name: 'Teetales Vibe 4', category: 'Trendy', image: '/designs/teetales-4.png' },
  { id: 'tt5', name: 'Teetales Vibe 5', category: 'Trendy', image: '/designs/teetales-5.png' },
  { id: 'tt6', name: 'Teetales Vibe 6', category: 'Trendy', image: '/designs/teetales-6.png' },
  { id: 'tt7', name: 'Teetales Vibe 7', category: 'Trendy', image: '/designs/teetales-7.png' },
];

export const PRODUCT_IMAGES = {
  tshirt: {
    black: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    white: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800',
    navy: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800',
    red: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
    green: 'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?auto=format&fit=crop&q=80&w=800',
    gray: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800',
  },
  hoodie: {
    black: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    white: 'https://images.unsplash.com/photo-1556821923-669e9116f57b?auto=format&fit=crop&q=80&w=800',
    navy: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800',
    red: 'https://images.unsplash.com/photo-1513373319109-eb154073eb0b?auto=format&fit=crop&q=80&w=800',
    green: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&q=80&w=800',
    gray: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800', // Fallback
  }
};
