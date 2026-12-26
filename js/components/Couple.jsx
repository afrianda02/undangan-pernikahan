function Couple() {
  const D = window.WEDDING;
  const Card = ({p, className=""}) => (
    <div className={"text-center p-6 md:p-8 relative overflow-hidden couple-photo-enter " + (p === D.groom ? "couple-enter-left" : "couple-enter-right") + " " + className}>
      <img src={p.photo} alt={p.name} className="parallax-photo soft-photo w-48 h-48 md:w-64 md:h-64 rounded-full mx-auto object-cover border-4 border-pink-200 shadow relative z-10" />
      <div className="enter-item flex justify-center mt-3 relative z-10" style={{transitionDelay:'0.15s'}}>
        {p === D.groom ? (
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-pink-600"><path d="M12 2 L22 20 L12 16 L2 20 Z" fill="currentColor" opacity="0.7"/></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-matcha-500" style={{color:'#8fb083'}}><path d="M12 2 C16 6 20 12 12 22 C4 12 8 6 12 2 Z" fill="currentColor" opacity="0.7"/></svg>
        )}
      </div>
      <h3 className="enter-item font-serif text-xl md:text-3xl mt-2 text-pink-700 relative z-10" style={{transitionDelay:'0.3s'}}>{p.name}</h3>
      <p className="enter-item text-stone-500 text-sm md:text-base mt-1 relative z-10" style={{transitionDelay:'0.45s'}}>{p.details}</p>
      <p className="enter-item text-stone-500 text-sm md:text-base mt-1 relative z-10" style={{transitionDelay:'0.45s'}}>{p.parents}</p>
    </div>
  );
  return (
    <React.Fragment>
      {/* Slide 1: We Found Love + QS. Ar-Rum:21 */}
      <div className="snap-section reveal py-8 px-4 md:py-16 md:px-6">
        <Watermark />
        <PatternFrame />
        <div className="max-w-md mx-auto md:max-w-2xl w-full flex flex-col items-center gap-5">
          <h2 className="font-script text-5xl md:text-7xl text-pink-700 text-center">We Found Love</h2>
          <PatternDivider />
          <blockquote className="text-center text-base md:text-xl italic text-stone-600 px-2 leading-relaxed">
            “Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda kebesaran Allah bagi kaum yang berpikir.”
            <footer className="not-italic text-pink-700 text-sm md:text-base mt-3">— QS. Ar-Rum: 21</footer>
          </blockquote>
        </div>
      </div>
      {/* Slide 2: salam pembuka + mempelai pria */}
      <div className="snap-section reveal py-8 px-4 md:py-16 md:px-6">
        <Watermark />
        <PatternFrame />
        <div className="max-w-md mx-auto md:max-w-xl w-full flex flex-col items-center gap-4">
          <p className="text-center text-base md:text-xl text-stone-600">
            Assalamu’alaikum Warahmatullahi Wabarakatuh<br/>
            Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:
          </p>
          <Card p={D.groom} className="w-full" />
        </div>
      </div>
      {/* Slide 3: mempelai wanita */}
      <div className="snap-section reveal py-8 px-4 md:py-16 md:px-6">
        <Watermark />
        <PatternFrame />
        <div className="max-w-md mx-auto md:max-w-xl w-full flex flex-col items-center gap-4">
          <Card p={D.bride} className="w-full" />
        </div>
      </div>
    </React.Fragment>
  );
}