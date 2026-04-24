
import React from 'react';
import { motion } from 'motion/react';
import { Upload, Plus, Minus, Move, ShoppingCart, MessageCircle, Check, Camera, X as CloseIcon, RefreshCcw, Image as ImageIcon } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { CustomizationState, ProductType, ColorOption, Design } from '../types';
import { COLORS, DESIGNS } from '../constants';
import { ProductMockup } from '../components/ProductMockup';
import { removeBackground } from '../lib/imageUtils';

export const Customizer = () => {
  const [searchParams] = useSearchParams();
  const initialDesignId = searchParams.get('design');

  const [state, setState] = React.useState<CustomizationState>({
    productType: 'tshirt',
    color: COLORS[0],
    design: DESIGNS.find(d => d.id === initialDesignId) || null,
    customImage: null,
    selfieImage: null,
    size: 'M',
    scale: 1,
    position: { x: 0, y: 0 },
  });

  const [isCameraOpen, setIsCameraOpen] = React.useState(false);
  const [capturedImage, setCapturedImage] = React.useState<string | null>(null);
  const mockupRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [isProcessing, setIsProcessing] = React.useState(false);

  const startCamera = async () => {
    setIsCameraOpen(true);
    setCapturedImage(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setIsCameraOpen(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCameraOpen(false);
    setCapturedImage(null);
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        setCapturedImage(dataUrl);
      }
    }
  };

  const usePhoto = () => {
    if (capturedImage) {
      setState(prev => ({ ...prev, selfieImage: capturedImage }));
      stopCamera();
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = async (event) => {
        const rawData = event.target?.result as string;
        try {
          // Automatic Background Removal
          const transparentData = await removeBackground(rawData);
          setState(prev => ({ ...prev, customImage: transparentData, design: null }));
        } catch (error) {
          console.error("Background removal failed:", error);
          setState(prev => ({ ...prev, customImage: rawData, design: null }));
        } finally {
          setIsProcessing(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const getWhatsAppMessage = (mockupUrl: string = 'N/A') => {
    const designTitle = state.customImage ? 'Custom Client Upload' : (state.design?.name || 'No Design Selected');
    const designUrl = state.customImage ? 'Attached to manual chat' : (state.design?.image || 'N/A');
    
    return `*NEW ORDER - TEETALES.PK*
--------------------------------
👕 *Product:* ${state.productType.toUpperCase()}
🎨 *Color:* ${state.color.name}
📏 *Size:* ${state.size}
✨ *Design:* ${designTitle}

📸 *Mockup Preview:* ${mockupUrl}
🔗 *Design Original:* ${designUrl}

I'd like to confirm my order for this mockup and pay the 50% advance for production.`;
  };

  const captureMockup = async () => {
    if (!mockupRef.current) return null;
    try {
      const canvas = await html2canvas(mockupRef.current, {
        useCORS: true,
        scale: 2, // High resolution
        backgroundColor: null
      });
      return canvas.toDataURL('image/png');
    } catch (err) {
      console.error("Snapshot failed:", err);
      return null;
    }
  };

  const saveMockupToServer = async (base64: string) => {
    try {
      const response = await fetch('/api/save-snapshot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64 })
      });
      const data = await response.json();
      return data.url;
    } catch (err) {
      console.error("Server save failed:", err);
      return null;
    }
  };

  const handleOrder = async () => {
    setIsProcessing(true);
    const snapshot = await captureMockup();
    let mockupUrl = 'N/A';
    
    if (snapshot) {
      mockupUrl = (await saveMockupToServer(snapshot)) || 'N/A';
    }

    const message = getWhatsAppMessage(mockupUrl);
    const whatsappUrl = `https://wa.me/923431659033?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setIsProcessing(false);
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-[1440px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Left: Controls */}
        <div className="w-full lg:w-[450px] space-y-10 order-2 lg:order-1">
          <div>
            <h1 className="text-3xl font-bold uppercase tracking-tighter mb-2">Customize Your Gear</h1>
            <p className="text-gray-500 text-sm">Premium quality, printed on demand.</p>
          </div>

          {/* Product Type */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">1. Select Product</h3>
              <div className="flex flex-col items-end gap-1">
                {!state.selfieImage && (
                  <span className="text-[9px] text-accent font-medium animate-pulse">
                    Ask someone near you to take the picture
                  </span>
                )}
                <button 
                  onClick={state.selfieImage ? () => setState(s => ({ ...s, selfieImage: null })) : startCamera}
                  className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-accent hover:text-accent/80 transition-colors"
                >
                  {state.selfieImage ? (
                    <><RefreshCcw className="w-3 h-3" /> Reset to Studio</>
                  ) : (
                    <><Camera className="w-3 h-3" /> Try on Selfie</>
                  )}
                </button>
              </div>
            </div>
            <div className="flex gap-3">
              {(['tshirt', 'hoodie'] as ProductType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setState(s => ({ ...s, productType: type }))}
                  className={`flex-1 py-3 border text-[11px] font-bold uppercase tracking-widest transition-all ${
                    state.productType === type ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selector */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">2. Choose Color</h3>
            <div className="flex flex-wrap gap-3">
              {COLORS.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setState(s => ({ ...s, color }))}
                  className={`w-8 h-8 rounded-full border transition-all p-0.5 ${
                    state.color.value === color.value ? 'border-black scale-110' : 'border-transparent'
                  }`}
                >
                  <div className="w-full h-full rounded-full border border-gray-100" style={{ backgroundColor: color.hex }} />
                </button>
              ))}
            </div>
          </div>

          {/* Design Selector */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">3. Pick a Design</h3>
              <label className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-black">
                {isProcessing ? (
                  <RefreshCcw className="w-3 h-3 animate-spin" />
                ) : (
                  <Upload className="w-3 h-3" />
                )}
                {isProcessing ? 'Processing...' : 'Upload'}
                <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
              </label>
            </div>
            <div className="grid grid-cols-5 gap-2 max-h-[240px] overflow-y-auto pr-2 custom-scrollbar">
              {DESIGNS.map((design) => (
                <button
                  key={design.id}
                  onClick={() => setState(s => ({ ...s, design, customImage: null }))}
                  className={`aspect-square border transition-all p-2 ${
                    state.design?.id === design.id ? 'border-black bg-gray-50' : 'border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <img src={design.image} alt={design.name} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">4. Select Size</h3>
            <div className="flex gap-2">
              {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                <button
                  key={size}
                  onClick={() => setState(s => ({ ...s, size }))}
                  className={`w-10 h-10 border text-[10px] font-bold uppercase tracking-widest transition-all ${
                    state.size === size ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 space-y-4">
            <button 
              onClick={handleOrder}
              disabled={isProcessing}
              className="w-full py-4 bg-black text-white text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {isProcessing ? (
                <>
                  <RefreshCcw className="w-4 h-4 animate-spin" />
                  Generating Order...
                </>
              ) : (
                'Order via WhatsApp'
              )}
            </button>
            <p className="text-center text-[10px] text-gray-400 italic leading-relaxed">
              “Since every piece is custom-made just for you, we require a 50% advance to start production.”
            </p>
          </div>
        </div>

        {/* Right: Preview (Mockup) */}
        <div className="flex-1 w-full order-1 lg:order-2 lg:sticky lg:top-32">
          {/* Show either customizer or checkout */}
          {searchParams.get('checkout') === 'true' ? (
            <CheckoutSection state={state} onOrder={handleOrder} isProcessing={isProcessing} onBack={() => window.history.back()} />
          ) : (
            <>
              <ProductMockup 
                ref={mockupRef}
                state={state} 
                onPositionChange={(pos) => setState(s => ({ ...s, position: pos }))}
              />
              
              <div className="mt-6 p-6 bg-gray-50 border border-gray-100 rounded-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                <Move className="w-3.5 h-3.5" /> Adjustment Controls
              </h3>
              <div className="flex gap-4">
                <button 
                  onClick={() => setState(s => ({ ...s, position: { x: 0, y: 0 } }))}
                  className="text-[9px] font-bold uppercase tracking-widest text-accent hover:underline"
                >
                  Center Design
                </button>
                <button 
                  onClick={() => setState(s => ({ ...s, position: { x: 0, y: 0 }, scale: 1 }))}
                  className="text-[9px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
                >
                  Reset All
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Scale Control */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Size / Scale</span>
                  <span className="text-[10px] font-mono font-bold bg-white px-2 py-0.5 rounded border border-gray-100">{Math.round(state.scale * 100)}%</span>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setState(s => ({ ...s, scale: Math.max(0.1, s.scale - 0.1) }))}
                    className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-white hover:border-black transition-all"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input 
                    type="range" min="0.1" max="3" step="0.05" value={state.scale} 
                    onChange={(e) => setState(s => ({ ...s, scale: parseFloat(e.target.value) }))}
                    className="flex-1 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                  <button 
                    onClick={() => setState(s => ({ ...s, scale: Math.min(3, s.scale + 0.1) }))}
                    className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-white hover:border-black transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Nudge Control */}
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block">Nudge Position</span>
                <div className="flex items-center gap-6">
                  <div className="grid grid-cols-3 gap-1.5">
                    <div />
                    <button 
                      onClick={() => setState(s => ({ ...s, position: { ...s.position, y: s.position.y - 2 } }))}
                      className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-white hover:border-black transition-all"
                      title="Move Up"
                    >
                      <Plus className="w-3.5 h-3.5 rotate-180" />
                    </button>
                    <div />
                    <button 
                      onClick={() => setState(s => ({ ...s, position: { ...s.position, x: s.position.x - 2 } }))}
                      className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-white hover:border-black transition-all"
                      title="Move Left"
                    >
                      <Plus className="w-3.5 h-3.5 -rotate-90" />
                    </button>
                    <div className="w-8 h-8 flex items-center justify-center">
                      <div className="w-1 h-1 bg-gray-300 rounded-full" />
                    </div>
                    <button 
                      onClick={() => setState(s => ({ ...s, position: { ...s.position, x: s.position.x + 2 } }))}
                      className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-white hover:border-black transition-all"
                      title="Move Right"
                    >
                      <Plus className="w-3.5 h-3.5 rotate-90" />
                    </button>
                    <div />
                    <button 
                      onClick={() => setState(s => ({ ...s, position: { ...s.position, y: s.position.y + 2 } }))}
                      className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-white hover:border-black transition-all"
                      title="Move Down"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <div />
                  </div>
                  <div className="flex-1 text-[9px] text-gray-400 leading-relaxed uppercase tracking-tight">
                    <span className="text-black font-bold">Pro Tip:</span><br/>
                    You can drag the design<br/>directly on the mockup<br/>for faster placement.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  </div>

  {/* Camera Modal */}
      {isCameraOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4">
          <div className="relative w-full max-w-md bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <button 
              onClick={stopCamera}
              className="absolute top-4 right-4 z-20 p-2 bg-black/50 rounded-full text-white hover:bg-black transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            <div className="aspect-[3/4] relative bg-black">
              {!capturedImage ? (
                <>
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className="w-full h-full object-cover scale-x-[-1]"
                  />
                  {/* Guidelines Overlay */}
                  <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                    <div className="w-[80%] h-[85%] border-2 border-dashed border-white/30 rounded-[2rem] relative">
                      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-24 h-24 border-2 border-white/20 rounded-full" /> {/* Head guide */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[40%] border-2 border-white/20 rounded-xl" /> {/* Torso guide */}
                    </div>
                    <div className="absolute top-10 text-center px-6">
                      <p className="text-white text-[10px] font-bold uppercase tracking-[0.2em] bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
                        Ask someone to take the photo
                      </p>
                    </div>
                    <div className="absolute bottom-10 text-center px-6 w-full">
                      <p className="text-white/80 text-[10px] font-medium leading-relaxed bg-black/40 backdrop-blur-sm p-3 rounded-2xl border border-white/5">
                        Capture from <span className="text-accent font-bold">Head to Lower Abdomen</span><br/>
                        for the perfect virtual fitting.
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <img src={capturedImage} className="w-full h-full object-cover" alt="Captured selfie" />
              )}
            </div>

            <div className="p-8 flex flex-col items-center gap-6">
              {!capturedImage ? (
                <>
                  <button 
                    onClick={takePhoto}
                    className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center group transition-transform active:scale-95"
                  >
                    <div className="w-16 h-16 rounded-full bg-white group-hover:bg-accent transition-colors" />
                  </button>
                  <p className="text-white/40 text-[9px] uppercase tracking-widest font-bold">Tap to capture</p>
                </>
              ) : (
                <div className="flex gap-4 w-full">
                  <button 
                    onClick={() => setCapturedImage(null)}
                    className="flex-1 py-4 border border-white/20 rounded-2xl text-white text-[11px] font-bold uppercase tracking-widest hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
                  >
                    <RefreshCcw className="w-4 h-4" /> Retake
                  </button>
                  <button 
                    onClick={usePhoto}
                    className="flex-1 py-4 bg-accent rounded-2xl text-white text-[11px] font-bold uppercase tracking-widest hover:bg-accent/80 transition-colors flex items-center justify-center gap-2"
                  >
                    <Check className="w-4 h-4" /> Use Photo
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

const CheckoutSection = ({ state, onBack, onOrder, isProcessing }: { state: CustomizationState; onBack: () => void; onOrder: () => void; isProcessing: boolean }) => {
  return (
    <div className="py-10 space-y-8">
      <button onClick={onBack} className="text-black font-bold flex items-center gap-2 hover:underline text-xs uppercase tracking-widest">
        ← Back to Edit
      </button>
      
      <div className="bg-white rounded-3xl border border-gray-100 p-8 space-y-8 shadow-sm">
        <h2 className="text-2xl font-bold uppercase tracking-tighter">Order Summary</h2>
        
        <div className="flex gap-6 p-6 bg-gray-50 rounded-2xl border border-gray-100">
          <div className="w-24 h-24 rounded-xl overflow-hidden bg-white border border-gray-100">
            <img src={state.customImage || state.design?.image} className="w-full h-full object-contain p-2" />
          </div>
          <div className="flex flex-col justify-center">
            <h4 className="font-bold text-lg uppercase tracking-tight">{state.productType} - {state.color.name}</h4>
            <div className="flex gap-4 mt-1">
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Size: {state.size}</span>
              <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">DTF Print</span>
            </div>
            <p className="text-accent font-bold mt-2">Rs. 1,499.00</p>
          </div>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:border-black outline-none transition-colors" placeholder="e.g. Ali Ahmed" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Phone Number</label>
              <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:border-black outline-none transition-colors" placeholder="+92 XXX XXXXXXX" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Shipping Address</label>
            <textarea className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:border-black outline-none h-24 transition-colors" placeholder="House #, Street, Area, City..." />
          </div>

          <div className="p-6 bg-accent/10 rounded-2xl border border-accent/20 space-y-3">
            <h4 className="font-bold flex items-center gap-2 text-accent uppercase text-[10px] tracking-widest">
              <ShieldCheck className="w-4 h-4" /> 50% Advance Required
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              Custom-made orders require a 50% advance to start production. Our team will guide you on WhatsApp after confirmation.
            </p>
          </div>

          <button 
            onClick={onOrder}
            disabled={isProcessing}
            className="w-full py-5 bg-[#25D366] text-white font-black text-lg rounded-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3 mt-8 shadow-xl shadow-green-500/20 disabled:opacity-50"
          >
            {isProcessing ? (
              <RefreshCcw className="w-5 h-5 animate-spin" />
            ) : (
              <MessageCircle className="w-6 h-6" />
            )}
            {isProcessing ? 'Generating Final Mockup...' : 'Confirm via WhatsApp'}
          </button>
        </form>
      </div>
    </div>
  );
};

const ShieldCheck = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);
