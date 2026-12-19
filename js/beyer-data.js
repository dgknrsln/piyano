/**
 * BEYER OP. 101 — A 4 MANI (ALLIEVO / ÖĞRENCİ) ETÜTLERİ
 * Bölüm 1: Alıştırma 3, 4, 5, 6, 7 (Sol + Sol Anahtarı, 4 El Öğrenci Kısmı)
 *
 * Her adım (step):
 * - measure, beat
 * - rh / lh: Sağ ve sol el notaları ('C5'..'G5' / 'C4'..'G4')
 * - rhDuration / lhDuration: 'w', 'h.', 'h', 'q', 'e'
 * - rf / lf: Parmak numaraları (1..5)
 * - slurStart / slurEnd: Legato ifade bağı
 * - tieToNext: Uzatma bağı
 * - repeatEnd: Ölçü sonunda tekrar çizgisi (:||)
 * - rest: 'w' | 'h' | 'q' (es)
 */

const BEYER_ETUDES = [
  {
    id: 'beyer-3',
    number: '3',
    title: 'Alıştırma No. 3 — Birlik Notalar (Allievo)',
    subtitle: 'A 4 Mani (Öğrenci) • Moderato • 4/4',
    difficulty: 'Başlangıç',
    timeSignature: [4, 4],
    tempo: 72,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 10,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Fa5(4) Sol5(5)',
      lh: 'Do4(5) Re4(4) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: 'Her iki elin 5 parmak pozisyonunda birlik notaları (4 vuruş) tam bağlı ve eşzamanlı çalması.',
    focusTip: 'Parmak uçları hep kendi tuşunun üzerinde kalsın; her birlik notayı 1-2-3-4 sayarak tut.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'w', rf: 1, lh: 'C4', lhDuration: 'w', lf: 5, slurStart: true, countBeats: true },
      { measure: 2, beat: 1, rh: 'D5', rhDuration: 'w', rf: 2, lh: 'D4', lhDuration: 'w', lf: 4 },
      { measure: 3, beat: 1, rh: 'E5', rhDuration: 'w', rf: 3, lh: 'E4', lhDuration: 'w', lf: 3 },
      { measure: 4, beat: 1, rh: 'F5', rhDuration: 'w', rf: 4, lh: 'F4', lhDuration: 'w', lf: 2 },
      { measure: 5, beat: 1, rh: 'G5', rhDuration: 'w', rf: 5, lh: 'G4', lhDuration: 'w', lf: 1 },
      { measure: 6, beat: 1, rh: 'F5', rhDuration: 'w', lh: 'F4', lhDuration: 'w' },
      { measure: 7, beat: 1, rh: 'E5', rhDuration: 'w', lh: 'E4', lhDuration: 'w' },
      { measure: 8, beat: 1, rh: 'D5', rhDuration: 'w', lh: 'D4', lhDuration: 'w', repeatEnd: true },
      { measure: 9, beat: 1, rh: 'C5', rhDuration: 'w', lh: 'C4', lhDuration: 'w', slurEnd: true },
      { measure: 10, beat: 1, rest: 'w', countBeats: true }
    ]
  },
  {
    id: 'beyer-4',
    number: '4',
    title: 'Alıştırma No. 4 — İkilik Notalar (Allievo)',
    subtitle: 'A 4 Mani (Öğrenci) • 4/4 • 2 Vuruşluk İkilikler',
    difficulty: 'Başlangıç',
    timeSignature: [4, 4],
    tempo: 76,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Fa5(4) Sol5(5)',
      lh: 'Do4(5) Re4(4) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: 'İki elin paralel hareketle ikilik notaları (2 vuruş) bağlı çalması ve ölçü sonu esleri.',
    focusTip: 'Her ikilik notayı tam 2 vuruş tut; bağ içindeki geçişlerde iki el aynı anda hareket etsin.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'h', lh: 'C4', lhDuration: 'h', slurStart: true, countBeats: true },
      { measure: 1, beat: 3, rh: 'D5', rhDuration: 'h', lh: 'D4', lhDuration: 'h' },
      { measure: 2, beat: 1, rh: 'E5', rhDuration: 'h', lh: 'E4', lhDuration: 'h' },
      { measure: 2, beat: 3, rh: 'F5', rhDuration: 'h', lh: 'F4', lhDuration: 'h' },
      { measure: 3, beat: 1, rh: 'G5', rhDuration: 'h', lh: 'G4', lhDuration: 'h' },
      { measure: 3, beat: 3, rh: 'F5', rhDuration: 'h', lh: 'F4', lhDuration: 'h' },
      { measure: 4, beat: 1, rh: 'E5', rhDuration: 'h', lh: 'E4', lhDuration: 'h' },
      { measure: 4, beat: 3, rh: 'D5', rhDuration: 'h', lh: 'D4', lhDuration: 'h', slurEnd: true, repeatEnd: true },

      { measure: 5, beat: 1, rh: 'E5', rhDuration: 'h', lh: 'E4', lhDuration: 'h', slurStart: true },
      { measure: 5, beat: 3, rh: 'F5', rhDuration: 'h', lh: 'F4', lhDuration: 'h' },
      { measure: 6, beat: 1, rh: 'G5', rhDuration: 'h', lh: 'G4', lhDuration: 'h' },
      { measure: 6, beat: 3, rh: 'E5', rhDuration: 'h', lh: 'E4', lhDuration: 'h' },
      { measure: 7, beat: 1, rh: 'C5', rhDuration: 'h', lh: 'C4', lhDuration: 'h', slurEnd: true },
      { measure: 7, beat: 3, rest: 'h', countBeats: true },
      { measure: 8, beat: 1, rest: 'w', countBeats: true }
    ]
  },
  {
    id: 'beyer-5',
    number: '5',
    title: 'Alıştırma No. 5 — Noktalı İkilik & Dörtlük (Allievo)',
    subtitle: 'A 4 Mani (Öğrenci) • 4/4 • 3+1 Ritim Kalıbı',
    difficulty: 'Başlangıç',
    timeSignature: [4, 4],
    tempo: 78,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Fa5(4) Sol5(5)',
      lh: 'Do4(5) Re4(4) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: '3 vuruşluk noktalı ikiliklerin ardından 4. vuruşta gelen dörtlük notalarla ritim hakimiyeti.',
    focusTip: 'Noktalı ikiliği "1-2-3" diye sonuna kadar tut, 4. vuruşta dörtlüğe geç.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'h.', lh: 'C4', lhDuration: 'h.', slurStart: true, countBeats: true },
      { measure: 1, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q' },
      { measure: 2, beat: 1, rh: 'E5', rhDuration: 'h.', lh: 'E4', lhDuration: 'h.' },
      { measure: 2, beat: 4, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },
      { measure: 3, beat: 1, rh: 'G5', rhDuration: 'h.', lh: 'G4', lhDuration: 'h.' },
      { measure: 3, beat: 4, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },
      { measure: 4, beat: 1, rh: 'E5', rhDuration: 'h.', lh: 'E4', lhDuration: 'h.' },
      { measure: 4, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q', slurEnd: true, repeatEnd: true },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'h.', lh: 'C4', lhDuration: 'h.', slurStart: true },
      { measure: 5, beat: 4, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 1, rh: 'G5', rhDuration: 'h.', lh: 'G4', lhDuration: 'h.' },
      { measure: 6, beat: 4, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q' },
      { measure: 7, beat: 1, rh: 'C5', rhDuration: 'h', rf: 1, lh: 'C4', lhDuration: 'h', lf: 5 },
      { measure: 7, beat: 3, rh: 'G5', rhDuration: 'h', rf: 5, lh: 'G4', lhDuration: 'h', lf: 1 },
      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'h.', lh: 'C4', lhDuration: 'h.', slurEnd: true, countBeats: true },
      { measure: 8, beat: 4, rest: 'q' }
    ]
  },
  {
    id: 'beyer-6',
    number: '6',
    title: 'Alıştırma No. 6 — 3/4 Vals Ölçüsü (Allievo)',
    subtitle: 'A 4 Mani (Öğrenci) • 3/4 • Dörtlük & İkilik',
    difficulty: 'Temel',
    timeSignature: [3, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 11,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Fa5(4) Sol5(5)',
      lh: 'Do4(5) Re4(4) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: '3/4\'lük ölçüde 1-2-3 sayımıyla dörtlük, ikilik ve noktalı ikiliklerin birleşimi.',
    focusTip: 'Her ölçünün 1. vuruşunu hafifçe hissettir; 9. ve 10. ölçülerdeki noktalı ikilikleri tam 3 vuruş tut.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'q', slurStart: true, countBeats: true },
      { measure: 1, beat: 2, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q' },
      { measure: 1, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q' },
      { measure: 2, beat: 1, rh: 'F5', rhDuration: 'h', lh: 'F4', lhDuration: 'h' },
      { measure: 2, beat: 3, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q' },
      { measure: 3, beat: 1, rh: 'E5', rhDuration: 'h', lh: 'E4', lhDuration: 'h' },
      { measure: 3, beat: 3, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'q' },
      { measure: 4, beat: 1, rh: 'D5', rhDuration: 'h', lh: 'D4', lhDuration: 'h' },
      { measure: 4, beat: 3, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q', slurEnd: true, repeatEnd: true },

      { measure: 5, beat: 1, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q', slurStart: true },
      { measure: 5, beat: 2, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },
      { measure: 5, beat: 3, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },
      { measure: 6, beat: 1, rh: 'F5', rhDuration: 'h', lh: 'F4', lhDuration: 'h' },
      { measure: 6, beat: 3, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q' },
      { measure: 7, beat: 1, rh: 'E5', rhDuration: 'h', lh: 'E4', lhDuration: 'h' },
      { measure: 7, beat: 3, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'q' },
      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'h.', lh: 'C4', lhDuration: 'h.', slurEnd: true, slurStart: true },
      { measure: 9, beat: 1, rh: 'G5', rhDuration: 'h.', lh: 'G4', lhDuration: 'h.', countBeats: true },
      { measure: 10, beat: 1, rh: 'C5', rhDuration: 'h.', lh: 'C4', lhDuration: 'h.', slurEnd: true },
      { measure: 11, beat: 1, rest: 'w', countBeats: true }
    ]
  },
  {
    id: 'beyer-7',
    number: '7',
    title: 'Alıştırma No. 7 — Dörtlükler & El Bağımsızlığı (Allievo)',
    subtitle: 'A 4 Mani (Öğrenci) • C (4/4) • Dörtlük & Sabit Ses',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Fa5(4) Sol5(5)',
      lh: 'Do4(5) Re4(4) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: 'Dörtlük akıcı hareketlerle parmak çevikliği ve bir el sabit tutarken diğer elin hareket ettiği 8 ölçülük koordinasyon etüdü.',
    focusTip: '5. ölçüde sol el Do4\'ü tutarken sağ el 1-3-5-3 basar; 6. ölçüde sağ el Do5\'i tutar; 7. ölçüde sağ el 1. vuruşta es verir.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'q', rhSlurStart: true, lhSlurStart: true, countBeats: true },
      { measure: 1, beat: 2, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q' },
      { measure: 1, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q' },
      { measure: 1, beat: 4, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },

      { measure: 2, beat: 1, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },
      { measure: 2, beat: 2, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },
      { measure: 2, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q' },
      { measure: 2, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q' },

      { measure: 3, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'q' },
      { measure: 3, beat: 2, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q' },
      { measure: 3, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q' },
      { measure: 3, beat: 4, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },
      { measure: 4, beat: 2, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },
      { measure: 4, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q' },
      { measure: 4, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q' },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'q', rf: 1, lh: 'C4', lhDuration: 'w', lhSlurEnd: true, countBeats: true },
      { measure: 5, beat: 2, rh: 'E5', rhDuration: 'q', rf: 3 },
      { measure: 5, beat: 3, rh: 'G5', rhDuration: 'q', rf: 5 },
      { measure: 5, beat: 4, rh: 'E5', rhDuration: 'q', rf: 3 },

      { measure: 6, beat: 1, rh: 'C5', rhDuration: 'w', rf: 1, rhSlurEnd: true, lh: 'C4', lhDuration: 'q', lf: 5, lhSlurStart: true },
      { measure: 6, beat: 2, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 6, beat: 3, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 6, beat: 4, lh: 'E4', lhDuration: 'q', lf: 3 },

      { measure: 7, beat: 1, rhRest: 'q', lh: 'C4', lhDuration: 'q', lf: 5, countBeats: true },
      { measure: 7, beat: 2, rh: 'E5', rhDuration: 'q', rf: 3, rhSlurStart: true, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 7, beat: 3, rh: 'G5', rhDuration: 'q', rf: 5, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 7, beat: 4, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'E4', lhDuration: 'q', lf: 3 },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'q', rf: 1, rhSlurEnd: true, lh: 'C4', lhDuration: 'q', lf: 5, lhSlurEnd: true, countBeats: true },
      { measure: 8, beat: 2, rest: 'q' },
      { measure: 8, beat: 3, rest: 'h' }
    ]
  },
  {
    id: 'beyer-8',
    number: '8',
    title: 'Alıştırma No. 8 — Sabit Sol El & Melodik Sağ El (Allievo)',
    subtitle: 'A 4 Mani (Öğrenci) • C (4/4) • 16 Ölçü (2 Satır)',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Sol5(5)',
      lh: 'Sol4(2)'
    },
    description: 'Sol el birlik Sol4/Fa4 baslarını tutarken sağ elin dörtlük melodiler ve ölçü geçiş bağları çaldığı 16 ölçülük etüt.',
    focusTip: 'Ölçü sonundaki küçük bağlarda son dörtlüğü bırakmadan sonraki ölçünün ilk notasına bağla.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'q', rf: 1, rhSlurStart: true, lh: 'G4', lhDuration: 'w', lf: 2 },
      { measure: 1, beat: 2, rh: 'E5', rhDuration: 'q', rf: 3 },
      { measure: 1, beat: 3, rh: 'C5', rhDuration: 'q', rf: 1 },
      { measure: 1, beat: 4, rh: 'E5', rhDuration: 'q', rf: 3 },

      { measure: 2, beat: 1, rh: 'G5', rhDuration: 'q', rf: 5, lh: 'F4', lhDuration: 'w', lf: 2 },
      { measure: 2, beat: 2, rh: 'C5', rhDuration: 'q', rhSlurEnd: true },
      { measure: 2, beat: 3, rh: 'C5', rhDuration: 'q' },
      { measure: 2, beat: 4, rh: 'C5', rhDuration: 'q', rhSlurStart: true },

      { measure: 3, beat: 1, rh: 'D5', rhDuration: 'q', rhSlurEnd: true, lh: 'G4', lhDuration: 'w' },
      { measure: 3, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 3, beat: 3, rh: 'D5', rhDuration: 'q' },
      { measure: 3, beat: 4, rh: 'D5', rhDuration: 'q', rhSlurStart: true },

      { measure: 4, beat: 1, rh: 'E5', rhDuration: 'q', rhSlurEnd: true, lh: 'G4', lhDuration: 'w' },
      { measure: 4, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 4, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 4, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'q', rhSlurStart: true, lh: 'G4', lhDuration: 'w' },
      { measure: 5, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 5, beat: 3, rh: 'C5', rhDuration: 'q' },
      { measure: 5, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'G5', rhDuration: 'q', lh: 'F4', lhDuration: 'w' },
      { measure: 6, beat: 2, rh: 'C5', rhDuration: 'q', rhSlurEnd: true },
      { measure: 6, beat: 3, rh: 'C5', rhDuration: 'q' },
      { measure: 6, beat: 4, rh: 'C5', rhDuration: 'q', rhSlurStart: true },

      { measure: 7, beat: 1, rh: 'D5', rhDuration: 'q', rhSlurEnd: true, lh: 'G4', lhDuration: 'h' },
      { measure: 7, beat: 2, rh: 'D5', rhDuration: 'q', rhSlurStart: true },
      { measure: 7, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'h' },
      { measure: 7, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'G4', lhDuration: 'w' },
      { measure: 8, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 8, beat: 3, rh: 'C5', rhDuration: 'h', rhSlurEnd: true },

      { measure: 9, beat: 1, rh: 'G5', rhDuration: 'q', rf: 5, rhSlurStart: true, lh: 'G4', lhDuration: 'w', repeatStart: true },
      { measure: 9, beat: 2, rh: 'D5', rhDuration: 'q', rf: 2, rhSlurEnd: true },
      { measure: 9, beat: 3, rh: 'D5', rhDuration: 'q' },
      { measure: 9, beat: 4, rh: 'D5', rhDuration: 'q', rhSlurStart: true },

      { measure: 10, beat: 1, rh: 'E5', rhDuration: 'q', rf: 3, rhSlurEnd: true, lh: 'G4', lhDuration: 'w' },
      { measure: 10, beat: 2, rh: 'C5', rhDuration: 'q', rf: 1 },
      { measure: 10, beat: 3, rh: 'C5', rhDuration: 'q' },
      { measure: 10, beat: 4, rh: 'C5', rhDuration: 'q', rhSlurStart: true },

      { measure: 11, beat: 1, rh: 'G5', rhDuration: 'q', rhSlurEnd: true, lh: 'G4', lhDuration: 'w' },
      { measure: 11, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 11, beat: 3, rh: 'D5', rhDuration: 'q' },
      { measure: 11, beat: 4, rh: 'D5', rhDuration: 'q', rhSlurStart: true },

      { measure: 12, beat: 1, rh: 'E5', rhDuration: 'q', rhSlurEnd: true, lh: 'G4', lhDuration: 'h' },
      { measure: 12, beat: 2, rh: 'C5', rhDuration: 'q' },
      { measure: 12, beat: 3, rh: 'E5', rhDuration: 'q', rhSlurStart: true, lh: 'G4', lhDuration: 'h' },
      { measure: 12, beat: 4, rh: 'D5', rhDuration: 'q', rhSlurEnd: true },

      { measure: 13, beat: 1, rh: 'C5', rhDuration: 'q', rhSlurStart: true, lh: 'G4', lhDuration: 'w' },
      { measure: 13, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 13, beat: 3, rh: 'C5', rhDuration: 'q' },
      { measure: 13, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 14, beat: 1, rh: 'G5', rhDuration: 'q', lh: 'F4', lhDuration: 'w' },
      { measure: 14, beat: 2, rh: 'C5', rhDuration: 'q', rhSlurEnd: true },
      { measure: 14, beat: 3, rh: 'C5', rhDuration: 'q' },
      { measure: 14, beat: 4, rh: 'C5', rhDuration: 'q', rhSlurStart: true },

      { measure: 15, beat: 1, rh: 'D5', rhDuration: 'q', rhSlurEnd: true, lh: 'G4', lhDuration: 'h' },
      { measure: 15, beat: 2, rh: 'D5', rhDuration: 'q', rhSlurStart: true },
      { measure: 15, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'h' },
      { measure: 15, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 16, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'G4', lhDuration: 'w' },
      { measure: 16, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 16, beat: 3, rh: 'C5', rhDuration: 'h', rhSlurEnd: true, repeatEnd: true }
    ]
  },
  {
    id: 'beyer-12',
    number: '12',
    title: 'Alıştırma No. 12 — İki El (Esercizi a 2 Mani)',
    subtitle: 'Moderato • C (4/4) • Sağ El Dörtlükler, Sol El Birlikler',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Fa5(4) Sol5(5)',
      lh: 'Do4(5) Sol4(1)'
    },
    description: 'Sol el Do4 ve Sol4 birlik notalarını tutarken sağ elin 8 ölçü boyunca akıcı dörtlükler çaldığı 2 el alıştırması.',
    focusTip: '7. ölçüde sol el Do4 ve Sol4 ikilik notalarına geçerken sağ el 3-1-3-2 parmaklarıyla bitirir.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'q', rf: 1, rhSlurStart: true, lh: 'C4', lhDuration: 'w', lf: 5, lhSlurStart: true },
      { measure: 1, beat: 2, rh: 'D5', rhDuration: 'q', rf: 2 },
      { measure: 1, beat: 3, rh: 'E5', rhDuration: 'q', rf: 3 },
      { measure: 1, beat: 4, rh: 'F5', rhDuration: 'q', rf: 4 },

      { measure: 2, beat: 1, rh: 'G5', rhDuration: 'q', rf: 5, lh: 'G4', lhDuration: 'w', lf: 1 },
      { measure: 2, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 2, beat: 3, rh: 'C5', rhDuration: 'q' },
      { measure: 2, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 3, beat: 1, rh: 'D5', rhDuration: 'q', lh: 'C4', lhDuration: 'w' },
      { measure: 3, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 3, beat: 3, rh: 'F5', rhDuration: 'q' },
      { measure: 3, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'w' },
      { measure: 4, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 4, beat: 3, rh: 'G5', rhDuration: 'q' },
      { measure: 4, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 5, beat: 1, rh: 'D5', rhDuration: 'q', lh: 'C4', lhDuration: 'w' },
      { measure: 5, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 5, beat: 3, rh: 'F5', rhDuration: 'q' },
      { measure: 5, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'w' },
      { measure: 6, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 6, beat: 3, rh: 'G5', rhDuration: 'q' },
      { measure: 6, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 7, beat: 1, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'C4', lhDuration: 'h' },
      { measure: 7, beat: 2, rh: 'C5', rhDuration: 'q', rf: 1 },
      { measure: 7, beat: 3, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'G4', lhDuration: 'h' },
      { measure: 7, beat: 4, rh: 'D5', rhDuration: 'q', rf: 2 },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'C4', lhDuration: 'w', lhSlurEnd: true }
    ]
  },
  {
    id: 'beyer-13',
    number: '13',
    title: 'Alıştırma No. 13 — İki El (Sol El Dörtlükler)',
    subtitle: 'Esercizi a 2 Mani • C (4/4) • Sağ El Birlikler, Sol El Dörtlükler',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Sol5(5)',
      lh: 'Do4(5) Re4(4) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: '12. alıştırmanın ayna görüntüsü: sağ el Do5 ve Sol5 birliklerini tutarken sol el dörtlükleri çalar.',
    focusTip: 'Sol el 5-4-3-2-1 parmaklarıyla eşit ve bağlı (legato) ilerlerken sağ el uzun sesleri bırakmasın.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'w', rf: 1, rhSlurStart: true, lh: 'C4', lhDuration: 'q', lf: 5, lhSlurStart: true },
      { measure: 1, beat: 2, lh: 'D4', lhDuration: 'q', lf: 4 },
      { measure: 1, beat: 3, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 1, beat: 4, lh: 'F4', lhDuration: 'q', lf: 2 },

      { measure: 2, beat: 1, rh: 'G5', rhDuration: 'w', rf: 5, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 2, beat: 2, lh: 'E4', lhDuration: 'q' },
      { measure: 2, beat: 3, lh: 'C4', lhDuration: 'q' },
      { measure: 2, beat: 4, lh: 'E4', lhDuration: 'q' },

      { measure: 3, beat: 1, rh: 'C5', rhDuration: 'w', lh: 'D4', lhDuration: 'q' },
      { measure: 3, beat: 2, lh: 'E4', lhDuration: 'q' },
      { measure: 3, beat: 3, lh: 'F4', lhDuration: 'q' },
      { measure: 3, beat: 4, lh: 'D4', lhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'G5', rhDuration: 'w', lh: 'E4', lhDuration: 'q' },
      { measure: 4, beat: 2, lh: 'F4', lhDuration: 'q' },
      { measure: 4, beat: 3, lh: 'G4', lhDuration: 'q' },
      { measure: 4, beat: 4, lh: 'E4', lhDuration: 'q' },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'w', lh: 'D4', lhDuration: 'q' },
      { measure: 5, beat: 2, lh: 'E4', lhDuration: 'q' },
      { measure: 5, beat: 3, lh: 'F4', lhDuration: 'q' },
      { measure: 5, beat: 4, lh: 'D4', lhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'G5', rhDuration: 'w', lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 2, lh: 'F4', lhDuration: 'q' },
      { measure: 6, beat: 3, lh: 'G4', lhDuration: 'q' },
      { measure: 6, beat: 4, lh: 'E4', lhDuration: 'q' },

      { measure: 7, beat: 1, rh: 'C5', rhDuration: 'h', lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 7, beat: 2, lh: 'C4', lhDuration: 'q', lf: 1 },
      { measure: 7, beat: 3, rh: 'G5', rhDuration: 'h', lh: 'E4', lhDuration: 'q' },
      { measure: 7, beat: 4, lh: 'D4', lhDuration: 'q' },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'C4', lhDuration: 'w', lhSlurEnd: true }
    ]
  },
  {
    id: 'beyer-14',
    number: '14',
    title: 'Alıştırma No. 14 — İki El Nöbetleşe & Birlikte',
    subtitle: 'Esercizi a 2 Mani • C (4/4) • Tekrarlı 8 Ölçü',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Fa5(4) Sol5(5)',
      lh: 'Do4(5) Re4(4) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: 'İlk 4 ölçüde sağ ve sol el sırayla hareket eder; 5–8. ölçülerde her iki el birlikte dörtlükleri çalar.',
    focusTip: '4. ölçü sonundaki tekrar işaretine ve iki elin birlikte girdiği 5. ölçüye dikkat et.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'q', rhSlurStart: true, lh: 'C4', lhDuration: 'w', lhSlurStart: true },
      { measure: 1, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 1, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 1, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 2, beat: 1, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'w', lhSlurEnd: true },
      { measure: 2, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 2, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 2, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 3, beat: 1, rh: 'C5', rhDuration: 'w', lh: 'C4', lhDuration: 'q', lhSlurStart: true },
      { measure: 3, beat: 2, lh: 'D4', lhDuration: 'q' },
      { measure: 3, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 3, beat: 4, lh: 'F4', lhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'G5', rhDuration: 'w', rhSlurEnd: true, lh: 'G4', lhDuration: 'q', repeatEnd: true },
      { measure: 4, beat: 2, lh: 'F4', lhDuration: 'q' },
      { measure: 4, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 4, beat: 4, lh: 'D4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'q', rhSlurStart: true, lh: 'C4', lhDuration: 'q', lhSlurStart: true, repeatStart: true },
      { measure: 5, beat: 2, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q' },
      { measure: 5, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q' },
      { measure: 5, beat: 4, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },
      { measure: 6, beat: 2, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },
      { measure: 6, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'D4', lhDuration: 'q' },

      { measure: 7, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'q' },
      { measure: 7, beat: 2, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },
      { measure: 7, beat: 3, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'q' },
      { measure: 7, beat: 4, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'C4', lhDuration: 'w', lhSlurEnd: true }
    ]
  },
  {
    id: 'beyer-15',
    number: '15',
    title: 'Alıştırma No. 15 — İki El (Esercizi a 2 Mani)',
    subtitle: 'Esercizi a 2 Mani • C (4/4) • Noktalı İkilik & İkilik Kadans',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Fa5(4) Sol5(5)',
      lh: 'Do4(5) Fa4(2) Sol4(1)'
    },
    description: 'Sağ el 4 ölçülük melodik cümleler kurarken sol el birlik, tekrarlı dörtlük ve 7. ölçüde noktalı ikilik + Fa4 (2. parmak) eşliği yapar.',
    focusTip: '7. ölçüde sol elde Do4\'ü 3 vuruş tutup 4. vuruşta Fa4\'e (2. parmak) geç; 8. ölçüde Mi-Re-Do ikilik kadansıyla bitir.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'q', rhSlurStart: true, lh: 'C4', lhDuration: 'w', lhSlurStart: true },
      { measure: 1, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 1, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 1, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 2, beat: 1, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'w', lhSlurEnd: true },
      { measure: 2, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 2, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 2, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 3, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'w', lhSlurStart: true },
      { measure: 3, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 3, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 3, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'E5', rhDuration: 'h', lh: 'G4', lhDuration: 'q', lhSlurEnd: true },
      { measure: 4, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 4, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'G4', lhDuration: 'q' },
      { measure: 4, beat: 4, lh: 'G4', lhDuration: 'q', lhSlurStart: true },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'q', rhSlurStart: true, lh: 'C4', lhDuration: 'w', lhSlurEnd: true, lhSlurStart: true },
      { measure: 5, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 5, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 5, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'w', lhSlurEnd: true },
      { measure: 6, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 6, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 6, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 7, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'h.', lhSlurStart: true },
      { measure: 7, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 7, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 7, beat: 4, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q', lf: 2 },

      { measure: 8, beat: 1, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'h' },
      { measure: 8, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 8, beat: 3, rh: 'C5', rhDuration: 'h', rhSlurEnd: true, lh: 'C4', lhDuration: 'h', lhSlurEnd: true },

      { measure: 9, beat: 1, rh: 'D5', rhDuration: 'q', rhSlurStart: true, lh: 'G4', lhDuration: 'w', repeatStart: true },
      { measure: 9, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 9, beat: 3, rh: 'F5', rhDuration: 'q' },
      { measure: 9, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 10, beat: 1, rh: 'D5', rhDuration: 'w', rhSlurEnd: true, lh: 'G4', lhDuration: 'q', lhSlurStart: true },
      { measure: 10, beat: 2, lh: 'F4', lhDuration: 'q' },
      { measure: 10, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 10, beat: 4, lh: 'D4', lhDuration: 'q' },

      { measure: 11, beat: 1, rh: 'E5', rhDuration: 'q', rhSlurStart: true, lh: 'C4', lhDuration: 'w', lhSlurEnd: true },
      { measure: 11, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 11, beat: 3, rh: 'G5', rhDuration: 'q' },
      { measure: 11, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 12, beat: 1, rh: 'E5', rhDuration: 'h.', rhSlurEnd: true, lh: 'C4', lhDuration: 'q', lhSlurStart: true },
      { measure: 12, beat: 2, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 12, beat: 3, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 12, beat: 4, rh: 'D5', rhDuration: 'q', rhSlurStart: true, lh: 'G4', lhDuration: 'q', lf: 1 },

      { measure: 13, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'w', lhSlurEnd: true, lhSlurStart: true },
      { measure: 13, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 13, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 13, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 14, beat: 1, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'w', lhSlurEnd: true },
      { measure: 14, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 14, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 14, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 15, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'h.', lhSlurStart: true },
      { measure: 15, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 15, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 15, beat: 4, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },

      { measure: 16, beat: 1, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'h' },
      { measure: 16, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 16, beat: 3, rh: 'C5', rhDuration: 'h', rhSlurEnd: true, lh: 'C4', lhDuration: 'h', lhSlurEnd: true, repeatEnd: true }
    ]
  },
  {
    id: 'beyer-17',
    number: '17',
    title: 'Alıştırma No. 17 — Allegretto (İki El)',
    subtitle: 'Esercizi a 2 Mani • Allegretto • C (4/4) • 24 Ölçü (3 Satır)',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 96,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1)..Sol5(5)',
      lh: 'Do4(5) Re4(4) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: 'Sağ el uzun birlik notaları tutarken sol elin dörtlük eşlik çaldığı 3 satırlık (A-B-A) Allegretto etüdü.',
    focusTip: 'Orta bölümde (9–16. ölçüler) 15–16. ölçülerdeki dörtlük dönüşüne ve sol elin 16. ölçüdeki tam esine dikkat et.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'w', rf: 1, rhSlurStart: true, lh: 'E4', lhDuration: 'q', lf: 3, lhSlurStart: true },
      { measure: 1, beat: 2, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 1, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 1, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 2, beat: 1, rh: 'G5', rhDuration: 'w', rf: 5, lh: 'E4', lhDuration: 'q' },
      { measure: 2, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 2, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 2, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 3, beat: 1, rh: 'F5', rhDuration: 'w', lh: 'D4', lhDuration: 'q', lf: 4 },
      { measure: 3, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 3, beat: 3, lh: 'D4', lhDuration: 'q' },
      { measure: 3, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'E5', rhDuration: 'w', lh: 'C4', lhDuration: 'q', lf: 5 },
      { measure: 4, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 4, beat: 3, lh: 'C4', lhDuration: 'q' },
      { measure: 4, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'w', lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 5, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 5, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 5, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'G5', rhDuration: 'w', lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 6, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 7, beat: 1, rh: 'F5', rhDuration: 'h', rf: 4, lh: 'D4', lhDuration: 'q', lf: 4 },
      { measure: 7, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 7, beat: 3, rh: 'D5', rhDuration: 'h', rf: 2, lh: 'F4', lhDuration: 'q', lf: 2 },
      { measure: 7, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'E4', lhDuration: 'q' },
      { measure: 8, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 8, beat: 3, lh: 'C4', lhDuration: 'h', lhSlurEnd: true },

      { measure: 9, beat: 1, rh: 'F5', rhDuration: 'w', rhSlurStart: true, lh: 'F4', lhDuration: 'q', lf: 2, lhSlurStart: true },
      { measure: 9, beat: 2, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 9, beat: 3, lh: 'F4', lhDuration: 'q' },
      { measure: 9, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 10, beat: 1, rh: 'C5', rhDuration: 'w', lh: 'E4', lhDuration: 'q' },
      { measure: 10, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 10, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 10, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 11, beat: 1, rh: 'G5', rhDuration: 'w', lh: 'D4', lhDuration: 'q' },
      { measure: 11, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 11, beat: 3, lh: 'D4', lhDuration: 'q' },
      { measure: 11, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 12, beat: 1, rh: 'E5', rhDuration: 'w', lh: 'C4', lhDuration: 'q' },
      { measure: 12, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 12, beat: 3, lh: 'C4', lhDuration: 'q' },
      { measure: 12, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 13, beat: 1, rh: 'D5', rhDuration: 'h', lh: 'F4', lhDuration: 'q', lf: 2 },
      { measure: 13, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 13, beat: 3, rh: 'C5', rhDuration: 'h', lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 13, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 14, beat: 1, rh: 'G5', rhDuration: 'h', lh: 'D4', lhDuration: 'q', lf: 4 },
      { measure: 14, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 14, beat: 3, rh: 'F5', rhDuration: 'h', lh: 'C4', lhDuration: 'q', lf: 5 },
      { measure: 14, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 15, beat: 1, rh: 'D5', rhDuration: 'q', rhSlurEnd: true, rhSlurStart: true, lh: 'G4', lhDuration: 'w', lf: 1, lhSlurEnd: true },
      { measure: 15, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 15, beat: 3, rh: 'D5', rhDuration: 'q' },
      { measure: 15, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 16, beat: 1, rh: 'D5', rhDuration: 'q', lhRest: 'w' },
      { measure: 16, beat: 2, rh: 'F5', rhDuration: 'q', rf: 4 },
      { measure: 16, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 16, beat: 4, rh: 'D5', rhDuration: 'q', rhSlurEnd: true },

      { measure: 17, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurStart: true, lh: 'E4', lhDuration: 'q', lf: 3, lhSlurStart: true },
      { measure: 17, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 17, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 17, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 18, beat: 1, rh: 'G5', rhDuration: 'w', lh: 'E4', lhDuration: 'q' },
      { measure: 18, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 18, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 18, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 19, beat: 1, rh: 'F5', rhDuration: 'w', lh: 'D4', lhDuration: 'q' },
      { measure: 19, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 19, beat: 3, lh: 'D4', lhDuration: 'q' },
      { measure: 19, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 20, beat: 1, rh: 'E5', rhDuration: 'w', lh: 'C4', lhDuration: 'q' },
      { measure: 20, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 20, beat: 3, lh: 'C4', lhDuration: 'q' },
      { measure: 20, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 21, beat: 1, rh: 'C5', rhDuration: 'w', lh: 'E4', lhDuration: 'q' },
      { measure: 21, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 21, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 21, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 22, beat: 1, rh: 'G5', rhDuration: 'w', lh: 'E4', lhDuration: 'q' },
      { measure: 22, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 22, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 22, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 23, beat: 1, rh: 'F5', rhDuration: 'h', lh: 'D4', lhDuration: 'q' },
      { measure: 23, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 23, beat: 3, rh: 'D5', rhDuration: 'h', lh: 'F4', lhDuration: 'q' },
      { measure: 23, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 24, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'E4', lhDuration: 'q' },
      { measure: 24, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 24, beat: 3, lh: 'C4', lhDuration: 'h', lhSlurEnd: true }
    ]
  },
  {
    id: 'beyer-20',
    number: '20',
    title: 'Alıştırma No. 20 — Allegretto (Noktalı İkilikler)',
    subtitle: 'Esercizi a 2 Mani • Allegretto • C (4/4) • 16 Ölçü',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 96,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Sol5(5)',
      lh: 'Do4(5) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: 'Noktalı ikilik ve dörtlüklerle sağ el melodisi; 2. satırda tekrar işaretli 16 ölçülük etüt.',
    focusTip: 'Sağ eldeki noktalı ikilikleri tam 3 vuruş tutarken sol el dörtlük eşliğini akıcı sürdür.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'h.', rf: 1, rhSlurStart: true, lh: 'E4', lhDuration: 'q', lf: 3, lhSlurStart: true },
      { measure: 1, beat: 2, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 1, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 1, beat: 4, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'G4', lhDuration: 'q' },

      { measure: 2, beat: 1, rh: 'C5', rhDuration: 'h.', lh: 'E4', lhDuration: 'q' },
      { measure: 2, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 2, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 2, beat: 4, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 3, beat: 1, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'F4', lhDuration: 'q', lf: 2, lhSlurStart: true },
      { measure: 3, beat: 2, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 3, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurStart: true, lh: 'F4', lhDuration: 'q' },
      { measure: 3, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'F5', rhDuration: 'h', lh: 'D4', lhDuration: 'q' },
      { measure: 4, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 4, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'D4', lhDuration: 'q' },
      { measure: 4, beat: 4, lh: 'G4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'h.', rhSlurStart: true, lh: 'E4', lhDuration: 'q', lhSlurStart: true },
      { measure: 5, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 5, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 5, beat: 4, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'C5', rhDuration: 'h.', lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 6, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 4, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 7, beat: 1, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'F4', lhDuration: 'q', lhSlurStart: true },
      { measure: 7, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 7, beat: 3, rh: 'E5', rhDuration: 'q', rhSlurStart: true, lh: 'F4', lhDuration: 'q' },
      { measure: 7, beat: 4, rh: 'F5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'E4', lhDuration: 'q' },
      { measure: 8, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 8, beat: 3, lh: 'C4', lhDuration: 'q', lf: 5 },
      { measure: 8, beat: 4, lh: 'E4', lhDuration: 'q', lf: 3, lhSlurEnd: true },

      { measure: 9, beat: 1, rh: 'D5', rhDuration: 'h', rf: 2, lh: 'F4', lhDuration: 'q', lf: 2, lhSlurStart: true, repeatStart: true },
      { measure: 9, beat: 2, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 9, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurStart: true, lh: 'F4', lhDuration: 'q' },
      { measure: 9, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 10, beat: 1, rh: 'C5', rhDuration: 'q', rf: 1, lh: 'E4', lhDuration: 'w', lhSlurEnd: true },
      { measure: 10, beat: 2, rh: 'E5', rhDuration: 'q', rf: 3 },
      { measure: 10, beat: 3, rh: 'G5', rhDuration: 'q', rf: 5 },
      { measure: 10, beat: 4, rh: 'C5', rhDuration: 'q', rf: 1, rhSlurEnd: true },

      { measure: 11, beat: 1, rh: 'D5', rhDuration: 'h', lh: 'F4', lhDuration: 'q', lhSlurStart: true },
      { measure: 11, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 11, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurStart: true, lh: 'F4', lhDuration: 'q' },
      { measure: 11, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 12, beat: 1, rh: 'F5', rhDuration: 'h', lh: 'D4', lhDuration: 'q' },
      { measure: 12, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 12, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'D4', lhDuration: 'q' },
      { measure: 12, beat: 4, lh: 'G4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 13, beat: 1, rh: 'C5', rhDuration: 'h.', rhSlurStart: true, lh: 'E4', lhDuration: 'q', lhSlurStart: true },
      { measure: 13, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 13, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 13, beat: 4, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },

      { measure: 14, beat: 1, rh: 'C5', rhDuration: 'h.', lh: 'E4', lhDuration: 'q' },
      { measure: 14, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 14, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 14, beat: 4, rh: 'G5', rhDuration: 'q', lh: 'G4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 15, beat: 1, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'F4', lhDuration: 'q', lhSlurStart: true },
      { measure: 15, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 15, beat: 3, rh: 'E5', rhDuration: 'q', rhSlurStart: true, lh: 'F4', lhDuration: 'q' },
      { measure: 15, beat: 4, rh: 'F5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },

      { measure: 16, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'E4', lhDuration: 'q' },
      { measure: 16, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 16, beat: 3, lh: 'C4', lhDuration: 'h', lhSlurEnd: true, repeatEnd: true }
    ]
  },
  {
    id: 'beyer-21',
    number: '21',
    title: 'Alıştırma No. 21 — Moderato (İkilik Melodi & Bas)',
    subtitle: 'Esercizi a 2 Mani • Moderato • C (4/4) • 16 Ölçü',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Fa5(4) Sol5(5)',
      lh: 'Do4(5) Re4(4) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: 'Sağ el ikiliklerle şarkılı bir melodi çalarken sol el 5-1-3-1 kalıbıyla eşlik eder; 7–8. ölçülerde dörtlüklerle kadans yapar.',
    focusTip: '7. ölçüde sağ el Re5(2)–Fa5(4)–Mi5–Re5 inişini bağlı çal; 8. ölçüde sol el Do4\'ü 3 vuruş tutup 4. vuruşta Mi4\'e (3. parmak) geç.',
    steps: [
      { measure: 1, beat: 1, rh: 'E5', rhDuration: 'h', rf: 3, rhSlurStart: true, lh: 'C4', lhDuration: 'q', lf: 5, lhSlurStart: true },
      { measure: 1, beat: 2, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 1, beat: 3, rh: 'C5', rhDuration: 'h', rf: 1, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 1, beat: 4, lh: 'G4', lhDuration: 'q', lf: 1 },

      { measure: 2, beat: 1, rh: 'E5', rhDuration: 'h', lh: 'C4', lhDuration: 'q' },
      { measure: 2, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 2, beat: 3, rh: 'C5', rhDuration: 'h', lh: 'E4', lhDuration: 'q' },
      { measure: 2, beat: 4, lh: 'G4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 3, beat: 1, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'F4', lhDuration: 'q', lhSlurStart: true },
      { measure: 3, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 3, beat: 3, rh: 'D5', rhDuration: 'h', rf: 2, rhSlurStart: true, lh: 'F4', lhDuration: 'q' },
      { measure: 3, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'G5', rhDuration: 'h', rf: 5, lh: 'D4', lhDuration: 'q' },
      { measure: 4, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 4, beat: 3, rh: 'F5', rhDuration: 'h', rhSlurEnd: true, lh: 'D4', lhDuration: 'q' },
      { measure: 4, beat: 4, lh: 'G4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 5, beat: 1, rh: 'E5', rhDuration: 'h', rhSlurStart: true, lh: 'C4', lhDuration: 'q', lhSlurStart: true },
      { measure: 5, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 5, beat: 3, rh: 'C5', rhDuration: 'h', lh: 'E4', lhDuration: 'q' },
      { measure: 5, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'E5', rhDuration: 'h', lh: 'C4', lhDuration: 'q' },
      { measure: 6, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 6, beat: 3, rh: 'C5', rhDuration: 'h', lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 4, lh: 'G4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 7, beat: 1, rh: 'D5', rhDuration: 'q', rf: 2, rhSlurEnd: true, rhSlurStart: true, lh: 'F4', lhDuration: 'h', lhSlurStart: true },
      { measure: 7, beat: 2, rh: 'F5', rhDuration: 'q', rf: 4 },
      { measure: 7, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'h' },
      { measure: 7, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'h.', lhSlurEnd: true },
      { measure: 8, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 8, beat: 3, rh: 'C5', rhDuration: 'h', rhSlurEnd: true },
      { measure: 8, beat: 4, lh: 'E4', lhDuration: 'q', lf: 3, lhSlurStart: true },

      { measure: 9, beat: 1, rh: 'D5', rhDuration: 'h', lh: 'F4', lhDuration: 'q', repeatStart: true },
      { measure: 9, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 9, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurStart: true, lh: 'F4', lhDuration: 'q' },
      { measure: 9, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 10, beat: 1, rh: 'G5', rhDuration: 'h', lh: 'D4', lhDuration: 'q' },
      { measure: 10, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 10, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'D4', lhDuration: 'q' },
      { measure: 10, beat: 4, lh: 'G4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 11, beat: 1, rh: 'E5', rhDuration: 'h', lh: 'E4', lhDuration: 'q', lhSlurStart: true },
      { measure: 11, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 11, beat: 3, rh: 'E5', rhDuration: 'h', rhSlurStart: true, lh: 'E4', lhDuration: 'q' },
      { measure: 11, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 12, beat: 1, rh: 'G5', rhDuration: 'h', lh: 'D4', lhDuration: 'q' },
      { measure: 12, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 12, beat: 3, rh: 'F5', rhDuration: 'h', rhSlurEnd: true, lh: 'D4', lhDuration: 'q' },
      { measure: 12, beat: 4, lh: 'G4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 13, beat: 1, rh: 'E5', rhDuration: 'h', rhSlurStart: true, lh: 'C4', lhDuration: 'q', lhSlurStart: true },
      { measure: 13, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 13, beat: 3, rh: 'C5', rhDuration: 'h', lh: 'E4', lhDuration: 'q' },
      { measure: 13, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 14, beat: 1, rh: 'E5', rhDuration: 'h', lh: 'C4', lhDuration: 'q' },
      { measure: 14, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 14, beat: 3, rh: 'C5', rhDuration: 'h', lh: 'E4', lhDuration: 'q' },
      { measure: 14, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 15, beat: 1, rh: 'D5', rhDuration: 'q', rhSlurEnd: true, rhSlurStart: true, lh: 'F4', lhDuration: 'h', lhSlurEnd: true, lhSlurStart: true },
      { measure: 15, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 15, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'h' },
      { measure: 15, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 16, beat: 1, rh: 'C5', rhDuration: 'q', lh: 'C4', lhDuration: 'w', lhSlurEnd: true, repeatEnd: true },
      { measure: 16, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 16, beat: 3, rh: 'C5', rhDuration: 'h', rhSlurEnd: true }
    ]
  },
  {
    id: 'beyer-22',
    number: '22',
    title: 'Alıştırma No. 22 — Esli Giriş & İki El (Allievo)',
    subtitle: 'Esercizi a 2 Mani • C (4/4) • 16 Ölçü',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1)..Sol5(5)',
      lh: 'Do4(5)..Sol4(1)'
    },
    description: '1. ölçüde sol el tek başına başlar, 2. ölçüde sağ el girer; 2. satırda 2 ölçülük kısa bağlı cümleler yer alır.',
    focusTip: '1. ölçüde sağ el tam es verir; 8. ölçüde sol el Do4\'ü 3 vuruş tutup 4. vuruşta Sol4\'e geçer.',
    steps: [
      { measure: 1, beat: 1, rhRest: 'w', lh: 'C4', lhDuration: 'q', lf: 5, lhSlurStart: true },
      { measure: 1, beat: 2, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 1, beat: 3, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 1, beat: 4, lh: 'E4', lhDuration: 'q', lf: 3 },

      { measure: 2, beat: 1, rh: 'C5', rhDuration: 'q', rf: 1, rhSlurStart: true, lh: 'C4', lhDuration: 'h' },
      { measure: 2, beat: 2, rh: 'E5', rhDuration: 'q', rf: 3 },
      { measure: 2, beat: 3, rh: 'G5', rhDuration: 'q', rf: 5, lh: 'G4', lhDuration: 'h' },
      { measure: 2, beat: 4, rh: 'E5', rhDuration: 'q', rf: 3 },

      { measure: 3, beat: 1, rh: 'D5', rhDuration: 'q', rf: 2, lh: 'F4', lhDuration: 'h', lf: 2 },
      { measure: 3, beat: 2, rh: 'F5', rhDuration: 'q', rf: 4 },
      { measure: 3, beat: 3, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'G4', lhDuration: 'h', lf: 1, lhSlurEnd: true },
      { measure: 3, beat: 4, rh: 'D5', rhDuration: 'q', rf: 2 },

      { measure: 4, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'C4', lhDuration: 'q', lhSlurStart: true },
      { measure: 4, beat: 2, lh: 'E4', lhDuration: 'q' },
      { measure: 4, beat: 3, lh: 'G4', lhDuration: 'q' },
      { measure: 4, beat: 4, lh: 'E4', lhDuration: 'q' },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'q', rhSlurStart: true, lh: 'C4', lhDuration: 'w', lhSlurEnd: true },
      { measure: 5, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 5, beat: 3, rh: 'G5', rhDuration: 'q' },
      { measure: 5, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'D5', rhDuration: 'h', lh: 'C4', lhDuration: 'q', lhSlurStart: true },
      { measure: 6, beat: 2, lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 3, rh: 'G5', rhDuration: 'h', rhSlurEnd: true, lh: 'G4', lhDuration: 'q' },
      { measure: 6, beat: 4, lh: 'E4', lhDuration: 'q' },

      { measure: 7, beat: 1, rh: 'E5', rhDuration: 'q', rhSlurStart: true, lh: 'F4', lhDuration: 'h' },
      { measure: 7, beat: 2, rh: 'G5', rhDuration: 'q' },
      { measure: 7, beat: 3, rh: 'F5', rhDuration: 'q', lh: 'G4', lhDuration: 'h' },
      { measure: 7, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 8, beat: 1, rh: 'D5', rhDuration: 'q', lh: 'C4', lhDuration: 'h.', lhSlurEnd: true },
      { measure: 8, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 8, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurEnd: true },
      { measure: 8, beat: 4, lh: 'G4', lhDuration: 'q', lhSlurStart: true },

      { measure: 9, beat: 1, rh: 'D5', rhDuration: 'q', rf: 2, rhSlurStart: true, lh: 'F4', lhDuration: 'q', lf: 2, lhSlurEnd: true, lhSlurStart: true, repeatStart: true },
      { measure: 9, beat: 2, rh: 'E5', rhDuration: 'q', rf: 3 },
      { measure: 9, beat: 3, rh: 'D5', rhDuration: 'h', rf: 1, rhSlurEnd: true, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 9, beat: 4, lh: 'C4', lhDuration: 'q', lf: 5, lhSlurEnd: true },

      { measure: 10, beat: 1, rh: 'D5', rhDuration: 'q', rhSlurStart: true, lh: 'F4', lhDuration: 'q', lhSlurStart: true },
      { measure: 10, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 10, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'F4', lhDuration: 'q' },
      { measure: 10, beat: 4, lh: 'D4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 11, beat: 1, rh: 'D5', rhDuration: 'q', rf: 2, rhSlurStart: true, lh: 'D4', lhDuration: 'q', lf: 4, lhSlurStart: true },
      { measure: 11, beat: 2, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 11, beat: 3, rh: 'F5', rhDuration: 'q', rf: 4, lh: 'F4', lhDuration: 'q', lf: 2 },
      { measure: 11, beat: 4, rh: 'G5', rhDuration: 'q', rf: 5, lh: 'G4', lhDuration: 'q', lf: 1 },

      { measure: 12, beat: 1, rh: 'F5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },
      { measure: 12, beat: 2, rh: 'E5', rhDuration: 'q', lh: 'E4', lhDuration: 'q' },
      { measure: 12, beat: 3, rh: 'D5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },
      { measure: 12, beat: 4, rh: 'C5', rhDuration: 'q', rhSlurEnd: true, lh: 'D4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 13, beat: 1, rh: 'D5', rhDuration: 'q', rhSlurStart: true, lh: 'F4', lhDuration: 'q', lf: 2, lhSlurStart: true },
      { measure: 13, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 13, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'E4', lhDuration: 'q' },
      { measure: 13, beat: 4, lh: 'C4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 14, beat: 1, rh: 'D5', rhDuration: 'q', rhSlurStart: true, lh: 'F4', lhDuration: 'q', lhSlurStart: true },
      { measure: 14, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 14, beat: 3, rh: 'D5', rhDuration: 'h', rhSlurEnd: true, lh: 'F4', lhDuration: 'q' },
      { measure: 14, beat: 4, lh: 'D4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 15, beat: 1, rh: 'D5', rhDuration: 'q', rf: 2, rhSlurStart: true, lh: 'F4', lhDuration: 'q', lf: 2, lhSlurStart: true },
      { measure: 15, beat: 2, rh: 'F5', rhDuration: 'q', rf: 4, lh: 'D4', lhDuration: 'q', lf: 4 },
      { measure: 15, beat: 3, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 15, beat: 4, rh: 'D5', rhDuration: 'q', rf: 2, lh: 'F4', lhDuration: 'q', lf: 2 },

      { measure: 16, beat: 1, rh: 'C5', rhDuration: 'q', rf: 1, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 16, beat: 2, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 16, beat: 3, rh: 'C5', rhDuration: 'h', rf: 1, rhSlurEnd: true, lh: 'C4', lhDuration: 'h', lf: 5, lhSlurEnd: true, repeatEnd: true }
    ]
  },
  {
    id: 'beyer-23',
    number: '23',
    title: 'Alıştırma No. 23 — Moderato (İki El)',
    subtitle: 'Esercizi a 2 Mani • Moderato • C (4/4) • 16 Ölçü',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1) Re5(2) Mi5(3) Fa5(4) Sol5(5)',
      lh: 'Do4(5) Re4(4) Mi4(3) Fa4(2) Sol4(1)'
    },
    description: 'Sağ el 3-1-2-3 / 4-2-3 / 5-1 kalıplarıyla dörtlük melodi kurarken sol el birlik baslar üzerinden 4. ve 8. ölçülerde hareketlenir.',
    focusTip: 'Sol elin 1–3. ölçülerde birlik Do4–Re4–Mi4 notalarını tam 4 vuruş tutmasına özen göster.',
    steps: [
      { measure: 1, beat: 1, rh: 'E5', rhDuration: 'q', rf: 3, rhSlurStart: true, lh: 'C4', lhDuration: 'w', lf: 5, lhSlurStart: true },
      { measure: 1, beat: 2, rh: 'C5', rhDuration: 'q', rf: 1 },
      { measure: 1, beat: 3, rh: 'D5', rhDuration: 'q', rf: 2 },
      { measure: 1, beat: 4, rh: 'E5', rhDuration: 'q', rf: 3 },

      { measure: 2, beat: 1, rh: 'F5', rhDuration: 'q', rf: 4, lh: 'D4', lhDuration: 'w' },
      { measure: 2, beat: 2, rh: 'D5', rhDuration: 'q', rf: 2 },
      { measure: 2, beat: 3, rh: 'E5', rhDuration: 'q', rf: 3 },
      { measure: 2, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 3, beat: 1, rh: 'G5', rhDuration: 'q', rf: 5, lh: 'E4', lhDuration: 'w' },
      { measure: 3, beat: 2, rh: 'C5', rhDuration: 'q', rf: 1 },
      { measure: 3, beat: 3, rh: 'D5', rhDuration: 'q' },
      { measure: 3, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'D5', rhDuration: 'w', rhSlurEnd: true, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 4, beat: 2, lh: 'F4', lhDuration: 'q' },
      { measure: 4, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 4, beat: 4, lh: 'D4', lhDuration: 'q' },

      { measure: 5, beat: 1, rh: 'E5', rhDuration: 'q', rf: 3, rhSlurStart: true, lh: 'C4', lhDuration: 'w', lhSlurEnd: true, lhSlurStart: true },
      { measure: 5, beat: 2, rh: 'C5', rhDuration: 'q', rf: 1 },
      { measure: 5, beat: 3, rh: 'D5', rhDuration: 'q' },
      { measure: 5, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'F5', rhDuration: 'q', rf: 4, lh: 'D4', lhDuration: 'w' },
      { measure: 6, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 6, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 6, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 7, beat: 1, rh: 'G5', rhDuration: 'q', rf: 5, lh: 'E4', lhDuration: 'h' },
      { measure: 7, beat: 2, rh: 'C5', rhDuration: 'q', rf: 1 },
      { measure: 7, beat: 3, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 7, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'E4', lhDuration: 'q', lhSlurEnd: true },
      { measure: 8, beat: 2, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 8, beat: 3, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 8, beat: 4, lh: 'C4', lhDuration: 'q', lhSlurStart: true },

      { measure: 9, beat: 1, rh: 'F5', rhDuration: 'q', rf: 4, rhSlurStart: true, lh: 'D4', lhDuration: 'w', lf: 4, lhSlurEnd: true, lhSlurStart: true, repeatStart: true },
      { measure: 9, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 9, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 9, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 10, beat: 1, rh: 'G5', rhDuration: 'q', rf: 5, lh: 'E4', lhDuration: 'w' },
      { measure: 10, beat: 2, rh: 'C5', rhDuration: 'q', rf: 1 },
      { measure: 10, beat: 3, rh: 'D5', rhDuration: 'q' },
      { measure: 10, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 11, beat: 1, rh: 'F5', rhDuration: 'q', rf: 4, lh: 'F4', lhDuration: 'h' },
      { measure: 11, beat: 2, rh: 'D5', rhDuration: 'q', rf: 2 },
      { measure: 11, beat: 3, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'G4', lhDuration: 'h', lhSlurEnd: true },
      { measure: 11, beat: 4, rh: 'C5', rhDuration: 'q', rf: 1 },

      { measure: 12, beat: 1, rh: 'D5', rhDuration: 'w', rhSlurEnd: true, lh: 'G4', lhDuration: 'q', lhSlurStart: true },
      { measure: 12, beat: 2, lh: 'F4', lhDuration: 'q' },
      { measure: 12, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 12, beat: 4, lh: 'D4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 13, beat: 1, rh: 'E5', rhDuration: 'q', rhSlurStart: true, lh: 'C4', lhDuration: 'w', lhSlurStart: true },
      { measure: 13, beat: 2, rh: 'C5', rhDuration: 'q' },
      { measure: 13, beat: 3, rh: 'D5', rhDuration: 'q' },
      { measure: 13, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 14, beat: 1, rh: 'F5', rhDuration: 'q', lh: 'D4', lhDuration: 'w' },
      { measure: 14, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 14, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 14, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 15, beat: 1, rh: 'G5', rhDuration: 'q', lh: 'E4', lhDuration: 'h' },
      { measure: 15, beat: 2, rh: 'C5', rhDuration: 'q' },
      { measure: 15, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },
      { measure: 15, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },

      { measure: 16, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'E4', lhDuration: 'q' },
      { measure: 16, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 16, beat: 3, lh: 'C4', lhDuration: 'h', lhSlurEnd: true, repeatEnd: true }
    ]
  },
  {
    id: 'beyer-24',
    number: '24',
    title: 'Alıştırma No. 24 — Legato (İki El)',
    subtitle: 'Esercizi a 2 Mani • Legato • C (4/4) • 16 Ölçü',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 84,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1)..Sol5(5)',
      lh: 'Do4(5)..Sol4(1)'
    },
    description: '23. alıştırmanın tersi: sağ el uzun birlik notaları tutarken sol el 3-5-4-3 / 2-4-3-2 legato yürüyüşü yapar.',
    focusTip: 'Sol elin her ölçüdeki 4\'lü legato kalıbını kesintiye uğratmadan çal.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'w', rf: 1, rhSlurStart: true, lh: 'E4', lhDuration: 'q', lf: 3, lhSlurStart: true },
      { measure: 1, beat: 2, lh: 'C4', lhDuration: 'q', lf: 5 },
      { measure: 1, beat: 3, lh: 'D4', lhDuration: 'q' },
      { measure: 1, beat: 4, lh: 'E4', lhDuration: 'q' },

      { measure: 2, beat: 1, rh: 'D5', rhDuration: 'w', lh: 'F4', lhDuration: 'q', lf: 2 },
      { measure: 2, beat: 2, lh: 'D4', lhDuration: 'q', lf: 4 },
      { measure: 2, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 2, beat: 4, lh: 'F4', lhDuration: 'q' },

      { measure: 3, beat: 1, rh: 'E5', rhDuration: 'w', lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 3, beat: 2, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 3, beat: 3, lh: 'F4', lhDuration: 'q' },
      { measure: 3, beat: 4, lh: 'G4', lhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'D5', rhDuration: 'q', lh: 'F4', lhDuration: 'h' },
      { measure: 4, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 4, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },
      { measure: 4, beat: 4, rh: 'D5', rhDuration: 'q', rhSlurEnd: true, lh: 'F4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurStart: true, lh: 'E4', lhDuration: 'q', lf: 3, lhSlurStart: true },
      { measure: 5, beat: 2, lh: 'C4', lhDuration: 'q', lf: 5 },
      { measure: 5, beat: 3, lh: 'D4', lhDuration: 'q' },
      { measure: 5, beat: 4, lh: 'E4', lhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'D5', rhDuration: 'w', lh: 'F4', lhDuration: 'q' },
      { measure: 6, beat: 2, lh: 'D4', lhDuration: 'q' },
      { measure: 6, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 4, lh: 'F4', lhDuration: 'q' },

      { measure: 7, beat: 1, rh: 'E5', rhDuration: 'q', rf: 3, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 7, beat: 2, rh: 'C5', rhDuration: 'q', rf: 1, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 7, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },
      { measure: 7, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'E4', lhDuration: 'q', lf: 3, lhSlurEnd: true },
      { measure: 8, beat: 2, lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 8, beat: 3, lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 8, beat: 4, lh: 'C4', lhDuration: 'q', lhSlurStart: true },

      { measure: 9, beat: 1, rh: 'D5', rhDuration: 'q', rf: 2, rhSlurStart: true, lh: 'F4', lhDuration: 'q', lf: 2, lhSlurEnd: true, lhSlurStart: true, repeatStart: true },
      { measure: 9, beat: 2, rh: 'F5', rhDuration: 'q', rf: 4, lh: 'D4', lhDuration: 'q', lf: 4 },
      { measure: 9, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 9, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },

      { measure: 10, beat: 1, rh: 'G5', rhDuration: 'q', rf: 5, lh: 'E4', lhDuration: 'w', lhSlurEnd: true },
      { measure: 10, beat: 2, rh: 'C5', rhDuration: 'q', rf: 1 },
      { measure: 10, beat: 3, rh: 'D5', rhDuration: 'q' },
      { measure: 10, beat: 4, rh: 'E5', rhDuration: 'q' },

      { measure: 11, beat: 1, rh: 'D5', rhDuration: 'q', lh: 'F4', lhDuration: 'q', lf: 2, lhSlurStart: true },
      { measure: 11, beat: 2, rh: 'F5', rhDuration: 'q', lh: 'D4', lhDuration: 'q', lf: 4 },
      { measure: 11, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 11, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },

      { measure: 12, beat: 1, rh: 'G5', rhDuration: 'q', rf: 5, lh: 'E4', lhDuration: 'h' },
      { measure: 12, beat: 2, rh: 'C5', rhDuration: 'q', rf: 1 },
      { measure: 12, beat: 3, rh: 'D5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },
      { measure: 12, beat: 4, rh: 'E5', rhDuration: 'q', rhSlurEnd: true, lh: 'F4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 13, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurStart: true, lh: 'E4', lhDuration: 'q', lf: 3, lhSlurStart: true },
      { measure: 13, beat: 2, lh: 'C4', lhDuration: 'q', lf: 5 },
      { measure: 13, beat: 3, lh: 'D4', lhDuration: 'q' },
      { measure: 13, beat: 4, lh: 'E4', lhDuration: 'q' },

      { measure: 14, beat: 1, rh: 'D5', rhDuration: 'w', lh: 'F4', lhDuration: 'q' },
      { measure: 14, beat: 2, lh: 'D4', lhDuration: 'q' },
      { measure: 14, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 14, beat: 4, lh: 'F4', lhDuration: 'q' },

      { measure: 15, beat: 1, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'q', lf: 1 },
      { measure: 15, beat: 2, rh: 'C5', rhDuration: 'q', lh: 'E4', lhDuration: 'q', lf: 3 },
      { measure: 15, beat: 3, rh: 'E5', rhDuration: 'q', lh: 'G4', lhDuration: 'q' },
      { measure: 15, beat: 4, rh: 'D5', rhDuration: 'q', lh: 'F4', lhDuration: 'q' },

      { measure: 16, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'E4', lhDuration: 'q' },
      { measure: 16, beat: 2, lh: 'G4', lhDuration: 'q' },
      { measure: 16, beat: 3, lh: 'C4', lhDuration: 'h', lhSlurEnd: true, repeatEnd: true }
    ]
  },
  {
    id: 'beyer-29',
    number: '29',
    title: 'Alıştırma No. 29 — Uzatma Bağı (Legatura di Valore)',
    subtitle: 'Esercizi a 2 Mani • C (4/4) • Ölçüden Ölçüye Uzatma Bağları',
    difficulty: 'Orta',
    timeSignature: [4, 4],
    tempo: 82,
    hands: 'both',
    lhClef: 'treble',
    measuresPerRow: 8,
    handPosition: {
      rh: 'Do5(1)..Sol5(5)',
      lh: 'Do4(5)..Sol4(1)'
    },
    description: 'Ölçü çizgisini aşan uzatma bağlarını (tie) öğreten temel etüt: bağlı notayı tekrar basmadan 5 vuruş boyunca tut!',
    focusTip: 'Mor uzatma bağıyla bağlı notalarda (örn. 1–2. ölçüde Sol el Do4, 2–3. ölçüde Sağ el Sol5) parmağını hiç kaldırmadan 5 vuruş tut.',
    steps: [
      { measure: 1, beat: 1, rh: 'C5', rhDuration: 'q', rf: 1, rhSlurStart: true, lh: 'C4', lhDuration: 'w', lf: 5, lhSlurStart: true, lhTieToNext: true },
      { measure: 1, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 1, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 1, beat: 4, rh: 'C5', rhDuration: 'q' },

      { measure: 2, beat: 1, rh: 'G5', rhDuration: 'w', rhTieToNext: true, lh: 'C4', lhDuration: 'q', lhTiedFromPrev: true },
      { measure: 2, beat: 2, lh: 'D4', lhDuration: 'q' },
      { measure: 2, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 2, beat: 4, lh: 'C4', lhDuration: 'q' },

      { measure: 3, beat: 1, rh: 'G5', rhDuration: 'q', rhTiedFromPrev: true, lh: 'G4', lhDuration: 'w', lhTieToNext: true },
      { measure: 3, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 3, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 3, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 4, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'G4', lhDuration: 'q', lhTiedFromPrev: true },
      { measure: 4, beat: 2, lh: 'F4', lhDuration: 'q' },
      { measure: 4, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 4, beat: 4, lh: 'D4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 5, beat: 1, rh: 'C5', rhDuration: 'q', rhSlurStart: true, lh: 'C4', lhDuration: 'w', lhSlurStart: true, lhTieToNext: true },
      { measure: 5, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 5, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 5, beat: 4, rh: 'C5', rhDuration: 'q' },

      { measure: 6, beat: 1, rh: 'G5', rhDuration: 'w', rhTieToNext: true, lh: 'C4', lhDuration: 'q', lhTiedFromPrev: true },
      { measure: 6, beat: 2, lh: 'D4', lhDuration: 'q' },
      { measure: 6, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 6, beat: 4, lh: 'C4', lhDuration: 'q' },

      { measure: 7, beat: 1, rh: 'G5', rhDuration: 'q', rhTiedFromPrev: true, lh: 'G4', lhDuration: 'w', lhTieToNext: true },
      { measure: 7, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 7, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 7, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 8, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'G4', lhDuration: 'q', lhTiedFromPrev: true },
      { measure: 8, beat: 2, lh: 'F4', lhDuration: 'q' },
      { measure: 8, beat: 3, lh: 'C4', lhDuration: 'h', lhSlurEnd: true },

      { measure: 9, beat: 1, rh: 'D5', rhDuration: 'q', rf: 2, rhSlurStart: true, lh: 'G4', lhDuration: 'w', lf: 1, lhSlurStart: true, lhTieToNext: true, repeatStart: true },
      { measure: 9, beat: 2, rh: 'E5', rhDuration: 'q' },
      { measure: 9, beat: 3, rh: 'F5', rhDuration: 'q' },
      { measure: 9, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 10, beat: 1, rh: 'G5', rhDuration: 'w', rhTieToNext: true, lh: 'G4', lhDuration: 'q', lhTiedFromPrev: true },
      { measure: 10, beat: 2, lh: 'F4', lhDuration: 'q', lf: 3 },
      { measure: 10, beat: 3, lh: 'D4', lhDuration: 'q', lf: 5 },
      { measure: 10, beat: 4, lh: 'F4', lhDuration: 'q' },

      { measure: 11, beat: 1, rh: 'G5', rhDuration: 'q', rhTiedFromPrev: true, lh: 'E4', lhDuration: 'w', lhTieToNext: true },
      { measure: 11, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 11, beat: 3, rh: 'D5', rhDuration: 'q' },
      { measure: 11, beat: 4, rh: 'F5', rhDuration: 'q' },

      { measure: 12, beat: 1, rh: 'E5', rhDuration: 'w', rhSlurEnd: true, lh: 'E4', lhDuration: 'q', lhTiedFromPrev: true },
      { measure: 12, beat: 2, lh: 'D4', lhDuration: 'q' },
      { measure: 12, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 12, beat: 4, lh: 'F4', lhDuration: 'q', lhSlurEnd: true },

      { measure: 13, beat: 1, rh: 'C5', rhDuration: 'q', rhSlurStart: true, lh: 'C4', lhDuration: 'w', lhSlurStart: true, lhTieToNext: true },
      { measure: 13, beat: 2, rh: 'D5', rhDuration: 'q' },
      { measure: 13, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 13, beat: 4, rh: 'C5', rhDuration: 'q' },

      { measure: 14, beat: 1, rh: 'G5', rhDuration: 'w', rhTieToNext: true, lh: 'C4', lhDuration: 'q', lhTiedFromPrev: true },
      { measure: 14, beat: 2, lh: 'D4', lhDuration: 'q' },
      { measure: 14, beat: 3, lh: 'E4', lhDuration: 'q' },
      { measure: 14, beat: 4, lh: 'C4', lhDuration: 'q' },

      { measure: 15, beat: 1, rh: 'G5', rhDuration: 'q', rhTiedFromPrev: true, lh: 'G4', lhDuration: 'w', lhTieToNext: true },
      { measure: 15, beat: 2, rh: 'F5', rhDuration: 'q' },
      { measure: 15, beat: 3, rh: 'E5', rhDuration: 'q' },
      { measure: 15, beat: 4, rh: 'D5', rhDuration: 'q' },

      { measure: 16, beat: 1, rh: 'C5', rhDuration: 'w', rhSlurEnd: true, lh: 'G4', lhDuration: 'q', lhTiedFromPrev: true },
      { measure: 16, beat: 2, lh: 'F4', lhDuration: 'q' },
      { measure: 16, beat: 3, lh: 'C4', lhDuration: 'h', lhSlurEnd: true, repeatEnd: true }
    ]
  }
];

window.BEYER_ETUDES = BEYER_ETUDES;
