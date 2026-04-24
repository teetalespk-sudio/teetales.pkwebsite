
import React from 'react';
import { motion } from 'motion/react';
import { CustomizationState } from '../types';
import { PRODUCT_IMAGES } from '../constants';

interface Props {
  state: CustomizationState;
}

export const ProductMockup = React.forwardRef<HTMLDivElement, Props & { onPositionChange?: (pos: { x: number; y: number }) => void }>(({ state, onPositionChange }, ref) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  
  // Combine native ref with our local containerRef
  React.useImperativeHandle(ref, () => containerRef.current!);

  const baseImg = state.productType === 'hoodie' 
    ? 'https://images.unsplash.com/photo-1556821923-669e9116f57b?auto=format&fit=crop&q=80&w=800' // Clean White Hoodie
    : 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800'; // Clean White T-Shirt

  const designImg = state.customImage || state.design?.image;
  const isDark = ['black', 'navy', 'green'].includes(state.color.value);
  const [isDragging, setIsDragging] = React.useState(false);

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-square bg-white rounded-3xl overflow-hidden flex items-center justify-center border border-gray-100 group shadow-2xl transition-colors duration-500"
      style={{ backgroundColor: state.selfieImage ? undefined : state.color.hex }}
    >
      {/* Fabric Texture Overlay (Subtle) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-20 bg-[url('https://www.transparenttextures.com/patterns/fabric.png')]" />
      
      {/* Product Base Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={state.selfieImage || baseImg} 
          alt="Product Base" 
          className={`w-full h-full object-cover transition-all duration-700 ${
            !state.selfieImage && state.color.value !== 'white' ? 'mix-blend-multiply brightness-110 contrast-110' : ''
          }`}
          referrerPolicy="no-referrer"
        />
        {/* Subtle shadow layer to keep depth on dark colors */}
        {!state.selfieImage && isDark && (
          <div className="absolute inset-0 bg-black/10 mix-blend-overlay pointer-events-none" />
        )}
      </div>

      {/* Print Safe Area (Visible only during drag) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: isDragging ? 1 : 0 }}
        className="absolute inset-0 pointer-events-none z-10"
      >
        <div className="absolute top-[20%] left-[25%] right-[25%] bottom-[25%] border-2 border-dashed border-accent/30 rounded-xl flex items-start justify-center pt-4">
          <span className="text-[8px] font-bold uppercase tracking-widest text-accent/60 bg-white/80 px-2 py-1 rounded">Optimal Print Area</span>
        </div>
      </motion.div>
      
      {designImg && (
        <motion.div
          drag
          dragMomentum={false}
          dragConstraints={containerRef}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={(_, info) => {
            setIsDragging(false);
            if (onPositionChange && containerRef.current) {
              const { width, height } = containerRef.current.getBoundingClientRect();
              const deltaX = (info.offset.x / width) * 100;
              const deltaY = (info.offset.y / height) * 100;
              
              onPositionChange({ 
                x: state.position.x + deltaX, 
                y: state.position.y + deltaY 
              });
            }
          }}
          className="absolute cursor-move active:cursor-grabbing touch-none"
          style={{
            width: `${state.scale * 35}%`, // Increased default scale slightly
            top: `${50 + state.position.y}%`,
            left: `${50 + state.position.x}%`,
            x: "-50%",
            y: "-50%",
            zIndex: 30,
          }}
          whileHover={{ scale: 1.02 }}
          whileDrag={{ 
            scale: 1.08, 
            filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.3))",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="relative group/design">
            <img 
              src={designImg} 
              alt="Design Overlay" 
              className={`w-full h-auto opacity-95 transition-all duration-300 ${
                isDark ? 'mix-blend-screen brightness-110' : 'mix-blend-multiply contrast-110'
              }`}
              referrerPolicy="no-referrer"
              draggable={false}
            />
            {/* Design Border on Hover */}
            <div className="absolute -inset-2 border border-accent/0 group-hover/design:border-accent/40 rounded-lg transition-all border-dashed" />
          </div>
        </motion.div>
      )}

      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-40">
        <div className="flex gap-2">
          <div className="bg-black/90 backdrop-blur-xl px-4 py-2 rounded-xl text-[10px] text-white font-bold uppercase tracking-widest shadow-2xl border border-white/10">
            {state.selfieImage ? 'Selfie Fitting' : 'Studio Mockup'}
          </div>
          {designImg && (
            <div className="bg-accent px-4 py-2 rounded-xl text-[10px] text-white font-bold uppercase tracking-widest shadow-2xl animate-pulse">
              Interactive
            </div>
          )}
        </div>
        
        <div className="text-[8px] font-bold uppercase tracking-[0.2em] text-gray-400 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-gray-100">
          Teetales.pk Premium DTF
        </div>
      </div>
    </div>
  );
});

