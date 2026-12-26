function Footer() {
  const D = window.WEDDING;
  return (
    <footer className="min-h-[100dvh] flex flex-col items-center justify-center py-16 px-6 text-center text-sm md:text-base text-stone-600 relative overflow-hidden">
      <Watermark />
      <PatternFrame />
      <div className="relative z-10">
        <p className="max-w-xl mx-auto mb-4">
          Merupakan sebuah kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dalam hari bahagia ini.
        </p>
        <p className="max-w-xl mx-auto mb-4">
          Terima kasih atas segala ucapan, doa, dan perhatian yang diberikan.
        </p>
        <p className="mb-2">Sampai jumpa di hari pernikahan kami!</p>
        <PatternFlower className="mb-2" />
        <p className="font-script text-3xl text-pink-700">
          {D.groom.nickname} & {D.bride.nickname}
        </p>
      </div>
    </footer>
  );
}