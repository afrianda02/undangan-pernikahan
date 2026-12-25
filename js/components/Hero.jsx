function Hero({ onStart }) {
  const D = window.WEDDING;
  const guest = window.getGuestName();
  return (
    <section className="hero-cover min-h-screen flex flex-col items-center justify-center text-center px-6 py-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage:'radial-gradient(circle at 20% 30%, #f4a7c3 0, transparent 40%), radial-gradient(circle at 80% 70%, #c9ddc0 0, transparent 40%)'}}></div>
      <Watermark />
      <p className="relative z-10 font-script tracking-[0.4em] text-pink-600 text-sm mb-4 fade-in" style={{animationDelay:'0.05s'}}>The Wedding of</p>
      <h1 className="relative z-10 font-script text-5xl md:text-7xl text-pink-700 mb-2 fade-in" style={{animationDelay:'0.2s'}}>{D.groom.nickname} & {D.bride.nickname}</h1>
      <p className="relative z-10 text-stone-600 mb-8 fade-in" style={{animationDelay:'0.35s'}}>{D.dateLabel}</p>
      <div className="relative z-10 border-t border-b border-pink-200 py-4 px-6 mt-2 fade-in" style={{animationDelay:'0.5s'}}>
        <p className="text-stone-500 text-sm mb-1">Kepada Yth.</p>
        <p className="text-xl font-medium text-pink-700">{guest}</p>
      </div>
      {/* <p className="relative z-10 max-w-md text-sm md:text-base text-stone-600 mt-4 fade-in" style={{animationDelay:'0.65s'}}>
        Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.
      </p> */}
      <a href="#acara" onClick={(e)=>{e.preventDefault(); onStart && onStart();}} className="hero-open-btn relative z-10 mt-6 px-6 py-3 btn-primary rounded-full text-sm fade-in" style={{animationDelay:'0.8s'}}>Buka Undangan</a>
    </section>
  );
}