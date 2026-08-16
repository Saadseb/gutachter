/**
 * Kachel-Geometrie für die Hero-Montage.
 *
 * Alles hier ist deterministisch: dieselbe Eingabe liefert auf Server und
 * Client dieselben Zahlen. Ein `Math.random()` im Render würde die Hydration
 * zerlegen, weil Server und Browser unterschiedliche Streuungen erzeugen.
 */

export const COLS = 5;
export const ROWS = 3;

export type Tile = {
  /** Stabiler React-Key und Reihenfolge im DOM. */
  id: string;
  /** Endposition im Raster, in Prozent des Bildcontainers. */
  left: number;
  top: number;
  width: number;
  height: number;
  /** Ausschnitt des Gesamtbildes, das diese Kachel zeigt. */
  bgX: number;
  bgY: number;
  /**
   * Startversatz, in Prozent der *eigenen* Kachelgröße. Dadurch bleibt die
   * Streuung bei jeder Viewport-Breite optisch gleich stark.
   */
  scatterX: number;
  scatterY: number;
  rotate: number;
  scale: number;
  /** 0 = Bildmitte, 1 = äußerste Ecke. Steuert Stagger und Streuweite. */
  radial: number;
};

/** Kleiner, schneller PRNG mit festem Seed — reproduzierbar über Reloads. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const TILES: Tile[] = (() => {
  const rand = mulberry32(20260816);
  const tiles: Tile[] = [];

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      // Position relativ zur Bildmitte, -0.5 bis 0.5.
      const cx = (col + 0.5) / COLS - 0.5;
      const cy = (row + 0.5) / ROWS - 0.5;

      const len = Math.hypot(cx, cy) || 1;
      const radial = Math.min(1, len / 0.55);

      // Kacheln fliegen nach außen weg — je weiter außen, desto weiter.
      const push = 90 + radial * 240 + rand() * 130;
      const jitterX = (rand() - 0.5) * 120;
      const jitterY = (rand() - 0.5) * 110;

      tiles.push({
        id: `${row}-${col}`,
        left: (col / COLS) * 100,
        top: (row / ROWS) * 100,
        width: 100 / COLS,
        height: 100 / ROWS,
        // Sprite-Mathematik: bei N Spalten laufen die Positionen in
        // (N-1) Schritten von 0 % bis 100 %.
        bgX: COLS > 1 ? (col / (COLS - 1)) * 100 : 0,
        bgY: ROWS > 1 ? (row / (ROWS - 1)) * 100 : 0,
        scatterX: (cx / len) * push + jitterX,
        scatterY: (cy / len) * push * 0.72 + jitterY,
        rotate: (rand() - 0.5) * 13,
        scale: 0.74 + rand() * 0.34,
        radial,
      });
    }
  }

  return tiles;
})();

/** Hintergrundgröße, damit ein Kachelausschnitt exakt das Gesamtbild abbildet. */
export const BACKGROUND_SIZE = `${COLS * 100}% ${ROWS * 100}%`;
