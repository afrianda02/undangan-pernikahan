function Footer() {
  const D = window.WEDDING;
  return (
    <footer className="py-8 text-center text-sm text-stone-500">
      Terima kasih atas doa & restunya.<br/>
      With love, <br/>
      {D.groom.nickname} & {D.bride.nickname}
    </footer>
  );
}