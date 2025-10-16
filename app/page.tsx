"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";

// Drop this file at: app/word-game/page.tsx  (Next.js App Router)
// Then visit /word-game
export default function Page() {
  // === DATA SETS ===
  const LETTERS = useMemo(
    () => [
      "a","á","b","d","ð","e","é","f","g","h","i","í","j","k","l","m","n","o","ó","p","r","s","t","u","ú","v","x","y","ý","þ","æ","ö",
    ],
    []
  );

  const WORDS_2_3 = useMemo(
    () =>
      [
        "og","ég","að","í","á","um","af","en","úr","ef",
        "já","nei","nú","þá","eða","svo","sem","til","við","þú",
        "hér","þar","fyr","inn","út","upp","oft","allt","einn","tveir",
        "þrið","mál","sól","má","fá","rauð","blá","svört","gul","græn",
        "haf","fjör","bær","vatn","eld","borð","könn","bók","mynd","leik",
        "ról","regn","snjór","vind","hús","brauð","mér","þér",
      ].filter((w) => w.length >= 2 && w.length <= 3),
    []
  );

  const WORDS_4_6 = useMemo(
    () =>
      [
        "borð","húsin","stóll","gluggi","skóli","krakki","fjara","fjall","eldur","vatnið",
        "síminn","götur","bækur","vinur","vinir","kisa","hundur","lykill","matur","bátur",
        "beygja","glerau","hátíð","helgi","krist","hádeg","kannar","bekkur","bátar","gata",
        "heimur","hestar","hálka","klifur","rauður","blár","grænn","gulur","hvítur","svartur",
        "svefn","sofað","sofa","vekja","vakna","klukka","píanó","hljóð","tónar","læknir",
        "barn","kona","maður","sonur","dóttir","vinkon","vinir2",
      ].filter((w) => w.length >= 4 && w.length <= 6),
    []
  );

  const WORDS_6_12 = useMemo(
    () =>
      [
        "sólskin","fjallganga","borgarstjóri","flugvöllur","leikskóli","grunnskóli","hádegismatur","morgunmatur","kvöldmatur","sumarfrí",
        "vetrarfrí","handbolti","knattspyrna","körfubolti","sjónvarp","útvarp","tölvuleikur","tónlist","svefnherbergi","barnaherbergi",
        "eldhúsborð","sjónvarpsstöð","útivist","hálendisferð","nokkrirs","algengur","vinnustaður","skrifstofa","höfuðborg","miðbær",
        "safnahús","sundlaug","heilsugæsla","leikvangur","flugstöð","bókasafn","bakaríið","sundbolur","regnjakki","snjóstormur",
        "vinkonur","fjölskylda","samgöngur","samfélag","veðurspá","veitingastaður","þjóðhátíð","norðurljós","ferðalangur","vistkerfi",
        "sjúkrahús","sjávarútvegur","háskólinn","kennslustund","forritun","tungumál","handverk",
      ].filter((w) => w.length >= 6 && w.length <= 12),
    []
  );

  const NAMES = useMemo(
    () => [
      "Jón","Anna","Guðrún","Sigurður","Kristín","Björn","Einar","Helga","Ólafur","Katrín",
      "Sigríður","Árni","Brynjar","Ingibjörg","Guðmundur","Bryndís","Magnús","Ragnar","Stefán","Ásta",
      "Þór","Þóra","Aron","Elín","Sara","Róbert","Bjarni","Kolbrún","Hildur","Lilja",
      "Kári","Tómas","Sunna","Hannes","Halla","María","Pétur","Daníel","Snorri","Hrefna",
      "Edda","Embla","Una","Dóra","Solla","Rakel","Rebekka","Íris","Nína","Saga",
      "Ari","Atli","Baldur","Bergur","Davíð","Egill","Friðrik","Gunnar","Hallgrímur","Haukur",
      "Heiða","Herdís","Hrafnhildur","Jóhann","Jóhanna","Karitas","Katla","Kolbeinn","Kristófer","Logi",
      "Lárus","Rannveig","Rósa","Ragnheiður","Selma","Svali","Tryggvi","Valgerður","Vigdís","Þórdís",
    ],
    []
  );

  // === INLINE STYLES ===
  const styles: Record<string, React.CSSProperties> = {
    root: {
      minHeight: "100vh",
      margin: 0,
      overflow: "hidden",
      background:
        "radial-gradient(1200px 800px at 70% -10%, rgba(56,189,248,0.2), transparent 60%), #0f172a",
      color: "#e2e8f0",
      fontFamily:
        'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
      userSelect: "none",
      position: "relative",
      display: "grid",
      gridTemplateRows: "1fr auto 1fr",
      placeItems: "center",
      padding: 16,
      cursor: "default",
    },
    timer: {
      position: "fixed",
      top: 16,
      right: 16,
      fontWeight: 700,
      letterSpacing: "0.04em",
      background: "rgba(2,6,23,0.6)",
      border: "1px solid rgba(148,163,184,0.25)",
      padding: "8px 12px",
      borderRadius: 999,
      boxShadow: "0 6px 24px rgba(0,0,0,0.35)",
    },
    word: {
      gridRow: "2 / 3",
      fontSize: "min(18vw, 220px)",
      fontWeight: 800,
      letterSpacing: "0.06em",
      lineHeight: 0.9,
      textAlign: "center",
      textShadow: "0 20px 60px rgba(0,0,0,0.55)",
      margin: 0,
    },
    controls: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      display: "flex",
      flexDirection: "column",
      gap: 14,
      alignItems: "center",
      color: "#94a3b8",
      fontSize: 15,
      opacity: 0.95,
    },
    btn: {
      appearance: "none" as any,
      border: 0,
      borderRadius: 14,
      padding: "14px 22px",
      fontSize: 18,
      fontWeight: 700,
      background: "linear-gradient(180deg, #38bdf8, #0284c7)",
      color: "#031525",
      boxShadow: "0 14px 40px rgba(2,132,199,0.45)",
      cursor: "pointer",
    },
    hint: { fontSize: 14, marginTop: 6 },
    overlay: {
      position: "fixed",
      inset: 0,
      background: "rgba(2,6,23,0.75)",
      backdropFilter: "blur(6px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
    },
    overlayHidden: { display: "none" },
    card: {
      width: "min(92vw, 540px)",
      background: "transparent",
      border: "none",
      borderRadius: 18,
      padding: 24,
      textAlign: "center" as const,
    },
    score: {
      fontSize: "min(6vw, 72px)",
      fontWeight: 900,
      margin: "6px 0 12px",
      color: "#38bdf8",
      textShadow: "0 12px 30px rgba(56,189,248,0.4)",
    },
    muted: { color: "#94a3b8" },
    topLeftControls: {
      position: "fixed",
      left: 16,
      top: 16,
      display: "flex",
      gap: 8,
    },
  };

  // === STATE ===
  type Mode = "easy" | "medium" | "hard" | "insane" | null;
  const [mode, setMode] = useState<Mode>(null);
  const [pool, setPool] = useState<string[]>([]);
  const poolIdxRef = useRef(0);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [remaining, setRemaining] = useState(60);
  const [current, setCurrent] = useState<string>("—");
  const timerRef = useRef<number | null>(null);

  function uniq(arr: string[]) { return Array.from(new Set(arr)); }
  function shuffle<T>(arr: T[]) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildPool(m: Mode): string[] {
    if (!m) return [];
    if (m === "easy") return [...LETTERS];
    if (m === "medium") return uniq(WORDS_2_3);
    if (m === "hard") {
      const names = NAMES.filter((n) => n.length >= 4 && n.length <= 6);
      return uniq([...WORDS_4_6, ...names]);
    }
    const names = NAMES.filter((n) => n.length >= 6 && n.length <= 12);
    return uniq([...WORDS_6_12, ...names]);
  }

  function start(m: Mode) {
    const p = shuffle(buildPool(m));
    if (!p.length) return;
    setMode(m);
    setPool(p);
    poolIdxRef.current = 0;
    setScore(0);
    setRemaining(60);
    setRunning(true);
    setCurrent(p[0].toUpperCase());
    poolIdxRef.current = 1;
  }

  function restart() {
    // Go back to mode selection
    if (timerRef.current) { window.clearInterval(timerRef.current); timerRef.current = null; }
    setRunning(false);
    setMode(null);
    setCurrent("—");
    setRemaining(60);
    poolIdxRef.current = 0;
  }
  function end() { setRunning(false); setCurrent("—"); }

  useEffect(() => {
    if (!running) {
      if (timerRef.current) { window.clearInterval(timerRef.current); timerRef.current = null; }
      return;
    }
    timerRef.current = window.setInterval(() => {
      setRemaining((s) => {
        if (s <= 1) { window.clearInterval(timerRef.current!); timerRef.current = null; end(); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) { window.clearInterval(timerRef.current); timerRef.current = null; } };
  }, [running]);

  useEffect(() => {
    function handle(e: MouseEvent | TouchEvent) {
      const t = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (t === "button") return;
      if (!running) return;
      if (poolIdxRef.current >= pool.length) {
        const reshuffled = shuffle(pool);
        setPool(reshuffled);
        poolIdxRef.current = 0;
      }
      const item = pool[poolIdxRef.current++];
      setCurrent(String(item).toUpperCase());
      setScore((s) => s + 1);
    }
    document.addEventListener("mousedown", handle);
    document.addEventListener("touchstart", handle, { passive: true } as any);
    return () => {
      document.removeEventListener("mousedown", handle);
      document.removeEventListener("touchstart", handle as any);
    };
  }, [running, pool]);

  const modeLabel = useMemo(() => {
    if (!mode) return "";
    return (
      {
        easy: "Auðvelt – Stafir (1)",
        medium: "Miðlungs – Orð (2–3)",
        hard: "Erfit – Orð/Nöfn (4–6)",
        insane: "Rugl – Orð/Nöfn (6–12)",
      } as const
    )[mode];
  }, [mode]);

  function ModeButtons() {
    return (
      <div style={styles.controls}>
        <button style={styles.btn} onClick={() => start("easy")}>Auðvelt – Stafir (1)</button>
        <button style={styles.btn} onClick={() => start("medium")}>Miðlungs – Orð (2–3)</button>
        <button style={styles.btn} onClick={() => start("hard")}>Erfit – Orð/Nöfn (4–6)</button>
        <button style={styles.btn} onClick={() => start("insane")}>Rugl – Orð/Nöfn (6–12)</button>
        <div style={styles.hint}>Smelltu hvar sem er til að sýna næsta orð/staf.</div>
      </div>
    );
  }

  function TopBar() {
    return (
      <div style={styles.topLeftControls}>
        <button style={styles.btn} onClick={restart}>Endurræsa (fara í val)</button>
        <button style={styles.btn} onClick={() => { setRunning(false); setMode(null); setCurrent("—"); }}>Velja erfiðleika</button>
      </div>
    );
  }

  return (
    <div style={styles.root}>
      <Head>
        <title>Orðaleikur – íslenskir stafir og orð (60 sek.)</title>
        <meta name="description" content="Skemmtilegur 60 sekúndna orðaleikur á íslensku – stafir, 2–3 stafa orð, 4–6 stafa orð og löng orð (6–12)." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Orðaleikur – íslenskir stafir og orð" />
        <meta property="og:description" content="Segðu sem flest orð á 60 sekúndum. Veldu auðvelt, miðlungs, erfitt eða brjálæðislegt mód." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://your-domain.vercel.app/word-game" />
        <meta name="twitter:card" content="summary" />
      </Head>
      <div style={styles.timer}>{`${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`}</div>
      <h1 style={styles.word}>{current}</h1>
      {!mode && <ModeButtons />}
      {mode && <TopBar />}
      {!running && mode && (
        <div style={{ ...styles.overlay }} role="dialog" aria-modal="true">
          <div style={styles.card}>
            <div style={styles.muted}>Tíminn er búinn!</div>
            <div style={styles.score}>{score}</div>
            <div style={{ ...styles.muted, marginBottom: 14 }}>Fjöldi orða/stafa</div>
            <div style={{ ...styles.muted, marginBottom: 14 }}>{modeLabel}</div>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button style={styles.btn} onClick={restart}>Spila aftur</button>
              <button style={styles.btn} onClick={() => { setRunning(false); setMode(null); setCurrent("—"); }}>Velja mód</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
