function Couple() {
  const D = window.WEDDING;
  const Card = ({p, className=""}) => (
    <div className={"text-center p-6 md:p-8 relative overflow-hidden " + className}>
      <img src={p.photo} alt={p.name} className="parallax-photo w-48 h-48 md:w-64 md:h-64 rounded-full mx-auto object-cover border-4 border-pink-200 shadow relative z-10" />
      <div className="flex justify-center mt-3 relative z-10">
        {p === D.groom ? (
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-pink-600"><path d="M12 2 L22 20 L12 16 L2 20 Z" fill="currentColor" opacity="0.7"/></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-matcha-500" style={{color:'#8fb083'}}><path d="M12 2 C16 6 20 12 12 22 C4 12 8 6 12 2 Z" fill="currentColor" opacity="0.7"/></svg>
        )}
      </div>
      <h3 className="font-serif text-xl md:text-3xl mt-2 text-pink-700 relative z-10">{p.name}</h3>
      <p className="text-stone-500 text-sm md:text-base mt-1 relative z-10">{p.parents}</p>
    </div>
  );
  return (
    <React.Fragment>
      {/* Slide 1: kata pembuka + mempelai pria */}
      <div className="snap-section reveal py-8 px-4 md:py-16 md:px-6">
        <Watermark />
        <div className="max-w-md mx-auto md:max-w-xl w-full flex flex-col items-center gap-4">
          <p className="text-center text-lg md:text-2xl text-stone-600">
            Dengan penuh rasa syukur dan izin Allah SWT, kami menghadirkan pasangan kami:
          </p>
          <Card p={D.groom} className="w-full" />
        </div>
      </div>
      {/* Slide 2: mempelai wanita + QS. Ar-Rum:21 */}
      <div className="snap-section reveal py-8 px-4 md:py-16 md:px-6">
        <Watermark />
        <div className="max-w-md mx-auto md:max-w-xl w-full flex flex-col items-center gap-4">
          <Card p={D.bride} className="w-full" />
          <blockquote className="max-w-2xl mx-auto text-center text-sm md:text-base italic text-stone-600 px-4">
            “Dan di antara tanda-tanda (kekuasaan)-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”
            <footer className="not-italic text-pink-700 text-xs md:text-sm mt-2">— QS. Ar-Rum: 21</footer>
          </blockquote>
        </div>
      </div>
    </React.Fragment>
  );
}