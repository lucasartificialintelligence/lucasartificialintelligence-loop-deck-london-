/**
 * Interface pilots (30 Dec, second 30 #25): London English for speakers of Chinese (Simplified), Polish and Arabic, on
 * the same three short lessons as the Portuguese pilot. Machine-drafted translations: noindex and marked as pilots
 * until a native speaker has checked every line.
 */
export const PILOT_EN: string[][] = [
  ["Hi, how are you?", "I'm fine, thanks. And you?", "My name's Ana.", "Nice to meet you.", "Where are you from?", "I'm from Brazil."],
  ["Could I have a coffee, please?", "To take away, please.", "How much is it?", "Can I pay by card?", "Sorry, could you say that again?", "Thanks, have a nice day."],
  ["Excuse me, where's the station?", "Is it far?", "Go straight on.", "Turn left.", "Which bus goes to the centre?", "Thanks a lot."],
];

export type PilotUI = { hear: string; slow: string; speak: string; listening: string; estimate: string };
export type Pilot = { code: "zh" | "pl" | "ar"; lang: string; dir: "ltr" | "rtl"; flag: string; title: string; lead: string; note: string; ui: PilotUI; lessons: { title: string; lines: string[] }[]; from: string };

export const PILOTS: Pilot[] = [
  {
    code: "zh",
    lang: "zh-Hans",
    dir: "ltr",
    flag: "🇨🇳",
    title: "伦敦英语，从第一天开口说",
    lead: "给说中文的人的试点课程：三节短课。听句子，大声说出来，看看手机的估计。不用写，没有作业。",
    note: "试点测试中（简体中文）。🎙️ 按钮只在你点击时才听；Loop Deck 不保存你的声音录音。",
    ui: { hear: "🔊 听英语", slow: "🐢 慢一点", speak: "🎙️ 说出来，看估计", listening: "正在听…", estimate: "手机的估计" },
    from: "我来自中国。",
    lessons: [
      { title: "第1课 · 打招呼", lines: ["你好，你好吗？", "我很好，谢谢。你呢？", "我叫安娜。", "很高兴认识你。", "你是哪里人？", "我来自中国。"] },
      { title: "第2课 · 在咖啡馆", lines: ["请给我一杯咖啡。", "外带，谢谢。", "多少钱？", "可以刷卡吗？", "对不起，可以再说一遍吗？", "谢谢，祝你今天愉快。"] },
      { title: "第3课 · 在城里", lines: ["打扰一下，车站在哪里？", "远吗？", "一直往前走。", "向左转。", "哪路公交车去市中心？", "非常感谢。"] },
    ],
  },
  {
    code: "pl",
    lang: "pl",
    dir: "ltr",
    flag: "🇵🇱",
    title: "Londyński angielski: mówisz od pierwszego dnia",
    lead: "Pilotaż dla osób mówiących po polsku: trzy krótkie lekcje. Posłuchaj zdania, powiedz je na głos i zobacz ocenę telefonu. Bez pisania, bez zadań domowych.",
    note: "Pilotaż w fazie testów (polski). Przycisk 🎙️ słucha tylko po dotknięciu; Loop Deck nie przechowuje nagrań Twojego głosu.",
    ui: { hear: "🔊 Posłuchaj po angielsku", slow: "🐢 Wolniej", speak: "🎙️ Powiedz i zobacz ocenę", listening: "Słucham…", estimate: "ocena telefonu" },
    from: "Jestem z Polski.",
    lessons: [
      { title: "Lekcja 1 · Powitania", lines: ["Cześć, jak się masz?", "Dobrze, dziękuję. A ty?", "Mam na imię Ana.", "Miło mi cię poznać.", "Skąd jesteś?", "Jestem z Polski."] },
      { title: "Lekcja 2 · W kawiarni", lines: ["Poproszę kawę.", "Na wynos, proszę.", "Ile to kosztuje?", "Czy mogę zapłacić kartą?", "Przepraszam, czy może pan powtórzyć?", "Dziękuję, miłego dnia."] },
      { title: "Lekcja 3 · W mieście", lines: ["Przepraszam, gdzie jest dworzec?", "Czy to daleko?", "Proszę iść prosto.", "Proszę skręcić w lewo.", "Który autobus jedzie do centrum?", "Bardzo dziękuję."] },
    ],
  },
  {
    code: "ar",
    lang: "ar",
    dir: "rtl",
    flag: "🌍",
    title: "إنجليزية لندن: تتكلم من اليوم الأول",
    lead: "تجربة للناطقين بالعربية: ثلاثة دروس قصيرة. استمع إلى الجملة، قلها بصوت عالٍ، وشاهد تقدير الهاتف. بلا كتابة وبلا واجبات.",
    note: "تجربة قيد الاختبار (العربية الفصحى). زر 🎙️ يستمع فقط عندما تلمسه؛ لا يحتفظ Loop Deck بأي تسجيلات لصوتك.",
    ui: { hear: "🔊 استمع بالإنجليزية", slow: "🐢 أبطأ", speak: "🎙️ تكلّم واحصل على تقدير", listening: "أستمع…", estimate: "تقدير الهاتف" },
    from: "أنا من مصر.",
    lessons: [
      { title: "الدرس 1 · التحية", lines: ["مرحبًا، كيف حالك؟", "بخير، شكرًا. وأنت؟", "اسمي آنا.", "تشرفت بمعرفتك.", "من أين أنت؟", "أنا من مصر."] },
      { title: "الدرس 2 · في المقهى", lines: ["أريد قهوة من فضلك.", "سفري، من فضلك.", "بكم هذا؟", "هل يمكنني الدفع بالبطاقة؟", "عذرًا، هل يمكنك أن تعيد ذلك؟", "شكرًا، يومك سعيد."] },
      { title: "الدرس 3 · في المدينة", lines: ["عفوًا، أين المحطة؟", "هل هي بعيدة؟", "امشِ إلى الأمام مباشرة.", "انعطف يسارًا.", "أي حافلة تذهب إلى وسط المدينة؟", "شكرًا جزيلًا."] },
    ],
  },
];

/** The English for a pilot line: lesson 1 line 6 follows the speaker's country. */
export function pilotEnglish(p: Pilot, lesson: number, line: number): string {
  if (lesson === 0 && line === 5) return p.code === "zh" ? "I'm from China." : p.code === "pl" ? "I'm from Poland." : "I'm from Egypt.";
  return PILOT_EN[lesson]![line]!;
}
