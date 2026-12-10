/**
 * Hand-written packs of colloquial German expressions, grouped by what one wants to say.
 * Each entry gives what a learner's idiom dictionary gives: the expression, a word-for-word
 * rendering where the meaning is not the sum of the words, the real meaning, how common it is,
 * its register and tone, one sentence to listen to, and a note.
 *
 * Written for Hodhod from general knowledge of everyday German; nothing is taken from any book.
 * Not yet reviewed by a teacher or a native speaker.
 */
import type { CuratedPack } from './types.ts'

export const talkFeelings: CuratedPack = {
  slug: 'talk-feelings',
  topic: 'talk-feelings',
  kind: 'expressions',
  level: 'basic',
  emoji: '😊',
  title: 'حال و احساس: اصطلاح‌های محاوره‌ای',
  description:
    'آلمانی‌ها در گفت‌وگوی روزمره حالشان را این‌طور می‌گویند: خوشحالی، دل‌گرفتگی، عصبانیت، نگرانی، تعجب و خستگی. هر اصطلاح با ترجمهٔ کلمه‌به‌کلمه، معنی واقعی، میزان رایج بودن و لحنش.',
  groups: [
    {
      title: 'حال خوب و خوشحالی',
      phrases: [
        { de: "Mir geht's gut.", fa: 'حالم خوب است.', freq: 3, reg: 'informal', lv: 'A1', ex: ["Danke der Nachfrage, mir geht's gut.", 'ممنون که پرسیدی، حالم خوب است.'], note: 'جواب معمول به «Wie geht\'s?». شکل کاملش Es geht mir gut است.', alt: ['Es geht mir gut.'] },
        { de: 'Ich bin gut drauf.', lit: '«من خوب رویش هستم»', fa: 'سرحالم، حال و حوصله‌ام خوب است.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Heute bin ich richtig gut drauf.', 'امروز حسابی سرحالم.'], note: 'برعکسش: Ich bin schlecht drauf.' },
        { de: 'Ich freue mich riesig.', lit: '«غول‌آسا خوشحالم»', fa: 'خیلی خیلی خوشحالم.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Ich freue mich riesig auf den Urlaub.', 'خیلی برای تعطیلات ذوق دارم.'], note: 'برای چیزی که در راه است: sich freuen auf. برای چیزی که اتفاق افتاده: sich freuen über.' },
        { de: 'im siebten Himmel sein', lit: '«در آسمان هفتم بودن»', fa: 'از خوشی در پوست خود نگنجیدن (بیشتر از عاشقی)', freq: 2, reg: 'informal', lv: 'B1', ex: ['Seit sie verliebt ist, ist sie im siebten Himmel.', 'از وقتی عاشق شده، روی ابرهاست.'], note: 'بار مثبت. مثل «روی ابرها بودن» در فارسی.' },
        { de: 'Das ist der Hammer!', lit: '«این چکش است!»', fa: 'معرکه است! محشر است!', freq: 3, reg: 'slang', lv: 'B1', ex: ['Das neue Album ist echt der Hammer!', 'آلبوم تازه واقعاً محشر است!'], note: 'معمولاً مثبت است، ولی با لحن تلخ یعنی «باورنکردنی و بد است». از لحن گوینده می‌فهمی.' },
        { de: 'Mir fällt ein Stein vom Herzen.', lit: '«سنگی از قلبم می‌افتد»', fa: 'خیالم راحت شد؛ باری از دوشم برداشته شد.', freq: 3, reg: 'informal', lv: 'B1', ex: ['Die Prüfung ist bestanden, mir fällt ein Stein vom Herzen.', 'امتحان را قبول شدم، خیالم راحت شد.'] },
        { de: 'Du hast mir den Tag gerettet.', lit: '«روزم را نجات دادی»', fa: 'روزم را ساختی.', freq: 2, reg: 'informal', lv: 'B1', ex: ['Danke für den Kaffee, du hast mir den Tag gerettet!', 'مرسی بابت قهوه، روزم را ساختی!'] },
        { de: 'Ich könnte die ganze Welt umarmen.', lit: '«می‌توانستم همهٔ دنیا را بغل کنم»', fa: 'از خوشحالی سر از پا نمی‌شناسم.', freq: 1, reg: 'informal', lv: 'B1', ex: ['Ich habe die Stelle bekommen, ich könnte die ganze Welt umarmen!', 'کار را گرفتم، از خوشحالی سر از پا نمی‌شناسم!'] },
      ],
    },
    {
      title: 'حال بد و دل‌گرفتگی',
      phrases: [
        { de: "Mir geht's nicht so gut.", fa: 'حالم زیاد خوب نیست.', freq: 3, reg: 'informal', lv: 'A1', ex: ["Ich bleibe heute zu Hause, mir geht's nicht so gut.", 'امروز خانه می‌مانم، حالم زیاد خوب نیست.'] },
        { de: 'Ich bin schlecht drauf.', lit: '«من بد رویش هستم»', fa: 'حوصله ندارم؛ حالم گرفته است.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Lass mich bitte in Ruhe, ich bin heute schlecht drauf.', 'لطفاً کاری به کارم نداشته باش، امروز حالم گرفته است.'] },
        { de: 'die Nase voll haben', lit: '«دماغ را پُر داشتن»', fa: 'از چیزی به ستوه آمدن؛ کلافه شدن', freq: 3, reg: 'informal', lv: 'B1', ex: ['Ich habe die Nase voll vom Regen.', 'دیگر از این باران به ستوه آمده‌ام.'], note: 'با von: die Nase voll haben von etwas. شکل تندتر و عامیانه‌اش die Schnauze voll haben است.', alt: ['die Schnauze voll haben'] },
        { de: 'am Boden zerstört sein', lit: '«روی زمین نابود شده بودن»', fa: 'به‌کلی داغان و ناامید بودن', freq: 2, reg: 'neutral', lv: 'B1', ex: ['Seit der Trennung ist er am Boden zerstört.', 'از وقتی جدا شده‌اند، به‌کلی داغان است.'] },
        { de: 'Das geht mir an die Nieren.', lit: '«این به کلیه‌هایم می‌رود»', fa: 'این خیلی ناراحتم می‌کند؛ به دلم می‌نشیند.', freq: 2, reg: 'informal', lv: 'B2', ex: ['Die Nachricht von seinem Unfall geht mir an die Nieren.', 'خبر تصادفش خیلی ناراحتم کرد.'] },
        { de: 'Mir ist zum Heulen zumute.', lit: '«حالم برای زار زدن است»', fa: 'دلم می‌خواهد گریه کنم.', freq: 1, reg: 'informal', lv: 'B2', ex: ['Nach dem Streit war mir zum Heulen zumute.', 'بعد از دعوا دلم می‌خواست گریه کنم.'], note: 'heulen در زبان روزمره یعنی گریه کردن (در اصل: زوزه کشیدن).' },
        { de: 'Kopf hoch!', lit: '«سر بالا!»', fa: 'سرت را بالا بگیر! ناامید نشو!', freq: 3, reg: 'informal', lv: 'A2', ex: ['Kopf hoch, beim nächsten Mal klappt es bestimmt!', 'ناامید نشو، دفعهٔ بعد حتماً جور می‌شود!'] },
        { de: 'Das wird schon wieder.', lit: '«این باز هم می‌شود»', fa: 'درست می‌شود، غصه نخور.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Mach dir keine Sorgen, das wird schon wieder.', 'نگران نباش، درست می‌شود.'], note: 'برای دلداری دادن به کسی که حالش خوب نیست یا مشکلی دارد.' },
      ],
    },
    {
      title: 'عصبانیت',
      phrases: [
        { de: 'Das nervt!', fa: 'این رو اعصاب است!', freq: 3, reg: 'informal', lv: 'A2', ex: ['Das ständige Klingeln nervt!', 'این زنگ زدن‌های پشت‌سرهم رو اعصاب است!'], alt: ['Das geht mir auf die Nerven.'] },
        { de: 'Das geht mir auf die Nerven.', lit: '«این روی اعصابم می‌رود»', fa: 'این رو اعصابم است.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Sein lautes Telefonieren geht mir auf die Nerven.', 'بلند تلفن حرف زدنش رو اعصابم است.'], note: 'برای آدم هم می‌گویند: Du gehst mir auf die Nerven! (تند است).' },
        { de: 'Ich bin sauer.', lit: '«من ترشم»', fa: 'دلخور و عصبانی‌ام.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Bist du sauer auf mich?', 'از دست من دلخوری؟'], note: 'از دست کسی: sauer auf jemanden. معنی اصلی sauer «ترش» است.' },
        { de: 'auf hundertachtzig sein', lit: '«روی صد و هشتاد بودن»', fa: 'از عصبانیت جوش آوردن', freq: 2, reg: 'informal', lv: 'B1', ex: ['Als er das gehört hat, war er sofort auf hundertachtzig.', 'وقتی این را شنید، فوراً جوش آورد.'], note: 'مثل عقربهٔ سرعت که به ۱۸۰ رسیده.' },
        { de: 'Mir platzt gleich der Kragen!', lit: '«الان یقه‌ام می‌ترکد!»', fa: 'دیگر صبرم تمام شده، الان منفجر می‌شوم!', freq: 2, reg: 'informal', lv: 'B1', ex: ['Wenn ihr nicht sofort leise seid, platzt mir gleich der Kragen!', 'اگر همین الان ساکت نشوید، منفجر می‌شوم!'] },
        { de: 'aus der Haut fahren', lit: '«از پوست بیرون پریدن»', fa: 'از کوره در رفتن', freq: 2, reg: 'informal', lv: 'B1', ex: ['Bei so einer Frage könnte ich aus der Haut fahren.', 'با چنین سؤالی از کوره در می‌روم.'] },
        { de: 'Reg dich ab!', fa: 'آرام باش! (به کسی که عصبانی است)', freq: 3, reg: 'informal', lv: 'A2', ex: ['Reg dich ab, es ist doch nichts passiert.', 'آرام باش، اتفاقی که نیفتاده.'], note: 'کمی تند است. مؤدبانه‌ترش: Beruhig dich.', alt: ['Beruhig dich.'] },
        { de: 'Das ist mir zu blöd.', lit: '«این برایم زیادی احمقانه است»', fa: 'دیگر حوصله‌اش را ندارم؛ ارزشش را ندارد.', freq: 2, reg: 'informal', lv: 'B1', ex: ['Diese Diskussion ist mir zu blöd, ich gehe.', 'دیگر حوصلهٔ این بحث را ندارم، می‌روم.'] },
      ],
    },
    {
      title: 'ترس و نگرانی',
      phrases: [
        { de: 'Ich mache mir Sorgen.', lit: '«برای خودم نگرانی درست می‌کنم»', fa: 'نگرانم.', freq: 3, reg: 'neutral', lv: 'A2', ex: ['Ich mache mir Sorgen um meine Mutter.', 'نگران مادرم هستم.'], note: 'نگران کسی یا چیزی: sich Sorgen machen um.' },
        { de: 'Mach dir keinen Kopf!', lit: '«برای خودت سر درست نکن!»', fa: 'نگرانش نباش؛ فکرش را نکن!', freq: 3, reg: 'informal', lv: 'B1', ex: ['Mach dir keinen Kopf, ich kümmere mich darum.', 'نگرانش نباش، خودم درستش می‌کنم.'] },
        { de: 'Ich bin total nervös.', fa: 'خیلی استرس دارم.', freq: 3, reg: 'neutral', lv: 'A2', ex: ['Vor dem Vorstellungsgespräch bin ich total nervös.', 'قبل از مصاحبهٔ کاری خیلی استرس دارم.'], note: 'دام: nervös یعنی «پراسترس»، نه «عصبانی». برای عصبانی بگو sauer یا wütend.' },
        { de: 'Ich habe Schiss.', fa: 'می‌ترسم؛ ترسیده‌ام.', freq: 2, reg: 'slang', lv: 'B1', ex: ['Vor der Prüfung habe ich ganz schön Schiss.', 'از امتحان حسابی می‌ترسم.'], note: 'عامیانه و کمی زمخت. معمولی‌اش: Ich habe Angst.', alt: ['Ich habe Angst.'] },
        { de: 'Mir rutscht das Herz in die Hose.', lit: '«قلبم توی شلوارم سُر می‌خورد»', fa: 'دلم هُری می‌ریزد؛ خیلی می‌ترسم.', freq: 1, reg: 'informal', lv: 'B2', ex: ['Als der Hund plötzlich bellte, rutschte mir das Herz in die Hose.', 'وقتی سگ یک‌دفعه پارس کرد، دلم هُری ریخت.'] },
        { de: 'wie auf glühenden Kohlen sitzen', lit: '«مثل روی زغال‌های گداخته نشستن»', fa: 'بی‌تاب منتظر بودن؛ روی آتش بودن', freq: 1, reg: 'informal', lv: 'B2', ex: ['Bis die Ergebnisse kommen, sitze ich wie auf glühenden Kohlen.', 'تا جواب‌ها بیاید، روی آتش نشسته‌ام.'] },
      ],
    },
    {
      title: 'تعجب',
      phrases: [
        { de: 'Echt?', fa: 'واقعاً؟', freq: 3, reg: 'informal', lv: 'A1', ex: ['Du hast im Lotto gewonnen? Echt?', 'در لاتاری برنده شدی؟ واقعاً؟'], alt: ['Wirklich?'] },
        { de: 'Das gibt’s doch nicht!', lit: '«این که وجود ندارد!»', fa: 'باورم نمی‌شود! امکان ندارد!', freq: 3, reg: 'informal', lv: 'A2', ex: ['Das gibt’s doch nicht, du bist auch hier!', 'باورم نمی‌شود، تو هم این‌جایی!'], note: 'هم برای تعجب خوشایند و هم ناخوشایند.' },
        { de: 'Ach du meine Güte!', lit: '«آه، ای نیکی من!»', fa: 'ای وای! خدای من!', freq: 2, reg: 'informal', lv: 'A2', ex: ['Ach du meine Güte, wie siehst du denn aus?', 'ای وای، این چه سر و وضعی است؟'] },
        { de: 'Ich glaub, ich spinne!', lit: '«فکر کنم دارم دیوانه می‌شوم!»', fa: 'باورم نمی‌شود! (بیشتر با عصبانیت)', freq: 2, reg: 'informal', lv: 'B1', ex: ['Ich glaub, ich spinne, wer hat mein Auto zugeparkt?', 'باورم نمی‌شود، کی جلوی ماشینم پارک کرده؟'] },
        { de: 'Da bin ich platt.', lit: '«آن‌وقت من صاف شده‌ام»', fa: 'هاج و واج ماندم؛ دهانم باز ماند.', freq: 2, reg: 'informal', lv: 'B1', ex: ['Du hast geheiratet? Da bin ich echt platt!', 'ازدواج کردی؟ دهانم باز ماند!'] },
        { de: 'Mich laust der Affe!', lit: '«میمون دارد مرا شپش‌گیری می‌کند!»', fa: 'عجب! باورنکردنی است!', freq: 1, reg: 'informal', lv: 'B2', ex: ['Mich laust der Affe, du hast ja aufgeräumt!', 'عجب، اتاقت را مرتب کرده‌ای!'], note: 'قدیمی و شوخی است؛ بیشتر از آدم‌های مسن‌تر می‌شنوی.' },
      ],
    },
    {
      title: 'خستگی و بی‌حوصلگی',
      phrases: [
        { de: 'Ich bin hundemüde.', lit: '«سگ‌خسته‌ام»', fa: 'از خستگی دارم می‌میرم.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Nach der Wanderung bin ich hundemüde.', 'بعد از کوه‌پیمایی از خستگی دارم می‌میرم.'] },
        { de: 'Ich bin fix und fertig.', lit: '«ثابت و تمام‌شده‌ام»', fa: 'به‌کلی از پا افتاده‌ام.', freq: 3, reg: 'informal', lv: 'B1', ex: ['Nach dem Umzug war ich fix und fertig.', 'بعد از اسباب‌کشی به‌کلی از پا افتاده بودم.'], note: 'دام: Ich bin fertig به‌تنهایی یعنی «کارم تمام شد». fix und fertig یا total fertig یعنی داغانم.' },
        { de: 'Ich bin völlig durch.', lit: '«کاملاً رد شده‌ام»', fa: 'دیگر رمقی برایم نمانده.', freq: 2, reg: 'slang', lv: 'B1', ex: ['Nach der Nachtschicht bin ich völlig durch.', 'بعد از شیفت شب دیگر رمقی برایم نمانده.'] },
        { de: 'Ich habe keinen Bock.', lit: '«بز ندارم»', fa: 'حوصله‌اش را ندارم.', freq: 3, reg: 'slang', lv: 'B1', ex: ['Ich habe keinen Bock auf Hausaufgaben.', 'حوصلهٔ تکلیف ندارم.'], note: 'خیلی رایج، بیشتر بین جوان‌ها. جلوی رئیس یا غریبه نگو؛ مؤدبانه‌اش Ich habe keine Lust است.', alt: ['Ich habe keine Lust.'] },
        { de: 'Mir ist langweilig.', fa: 'حوصله‌ام سر رفته.', freq: 3, reg: 'neutral', lv: 'A1', ex: ['Mir ist so langweilig, lass uns rausgehen.', 'حوصله‌ام خیلی سر رفته، بیا برویم بیرون.'], note: 'دام: Ich bin langweilig یعنی «من آدم کسل‌کننده‌ای هستم»! حتماً بگو Mir ist langweilig.' },
        { de: 'Mir fallen gleich die Augen zu.', lit: '«الان چشم‌هایم رویم می‌افتند»', fa: 'دارم از خواب می‌افتم.', freq: 2, reg: 'informal', lv: 'B1', ex: ['Lass uns morgen weitermachen, mir fallen gleich die Augen zu.', 'بیا فردا ادامه بدهیم، دارم از خواب می‌افتم.'] },
      ],
    },
  ],
}

export const talkOpinions: CuratedPack = {
  slug: 'talk-opinions',
  topic: 'talk-opinions',
  kind: 'expressions',
  level: 'basic',
  emoji: '💬',
  title: 'موافقت و مخالفت: اصطلاح‌های محاوره‌ای',
  description:
    'در گفت‌وگو چطور موافقت کنی، نیمه‌موافق باشی، مؤدبانه یا تند مخالفت کنی، نظرت را بگویی و شک کنی. با میزان رایج بودن و لحن هر جمله تا بدانی کجا بگویی.',
  groups: [
    {
      title: 'موافقت کامل',
      phrases: [
        { de: 'Genau!', fa: 'دقیقاً!', freq: 3, reg: 'neutral', lv: 'A1', ex: ['Genau, so habe ich das auch gemeint.', 'دقیقاً، منظور من هم همین بود.'] },
        { de: 'Stimmt.', fa: 'درست است.', freq: 3, reg: 'neutral', lv: 'A1', ex: ['Stimmt, das hatte ich ganz vergessen.', 'درست است، کاملاً یادم رفته بود.'], alt: ['Das stimmt.'] },
        { de: 'Da hast du recht.', fa: 'حق با توست.', freq: 3, reg: 'neutral', lv: 'A2', ex: ['Da hast du recht, wir sollten früher losfahren.', 'حق با توست، باید زودتر راه بیفتیم.'], note: 'مؤدبانه با Sie: Da haben Sie recht.' },
        { de: 'Klar!', fa: 'معلومه! البته!', freq: 3, reg: 'informal', lv: 'A1', ex: ['Hilfst du mir kurz? Klar!', 'یک لحظه کمکم می‌کنی؟ معلومه!'], alt: ['Na klar!', 'Logisch!'] },
        { de: 'Auf jeden Fall!', lit: '«در هر حال!»', fa: 'حتماً! قطعاً!', freq: 3, reg: 'informal', lv: 'A2', ex: ['Kommst du am Samstag mit? Auf jeden Fall!', 'شنبه می‌آیی؟ حتماً!'] },
        { de: 'Das sehe ich genauso.', lit: '«این را دقیقاً همین‌طور می‌بینم»', fa: 'من هم همین نظر را دارم.', freq: 3, reg: 'neutral', lv: 'B1', ex: ['Das sehe ich genauso, der Preis ist zu hoch.', 'من هم همین نظر را دارم، قیمت زیادی بالاست.'] },
        { de: 'Da bin ich ganz deiner Meinung.', lit: '«آن‌جا کاملاً هم‌عقیدهٔ توام»', fa: 'کاملاً با تو موافقم.', freq: 2, reg: 'neutral', lv: 'B1', ex: ['In diesem Punkt bin ich ganz deiner Meinung.', 'در این مورد کاملاً با تو موافقم.'] },
        { de: 'Das kannst du laut sagen!', lit: '«این را می‌توانی بلند بگویی!»', fa: 'صد در صد! دقیقاً همین‌طور است!', freq: 2, reg: 'informal', lv: 'B1', ex: ['Das Wetter ist schrecklich. Das kannst du laut sagen!', 'هوا افتضاح است. صد در صد!'] },
        { de: 'Abgemacht!', lit: '«قرارگذاشته‌شده!»', fa: 'قبول! قرارمان همین!', freq: 3, reg: 'informal', lv: 'A2', ex: ['Wir treffen uns um acht am Bahnhof. Abgemacht!', 'ساعت هشت در ایستگاه همدیگر را می‌بینیم. قبول!'] },
      ],
    },
    {
      title: 'نیمه‌موافق و بی‌اشتیاق',
      phrases: [
        { de: 'Kann sein.', fa: 'شاید؛ ممکن است.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Kann sein, dass er später kommt.', 'ممکن است دیرتر بیاید.'] },
        { de: 'Im Prinzip schon.', lit: '«در اصل، آره»', fa: 'اصولاً آره (ولی…)', freq: 2, reg: 'neutral', lv: 'B1', ex: ['Hast du Zeit? Im Prinzip schon, aber nicht heute.', 'وقت داری؟ اصولاً آره، ولی امروز نه.'] },
        { de: 'Jein.', lit: '«آره‌نه»', fa: 'هم آره هم نه.', freq: 2, reg: 'informal', lv: 'B1', ex: ['Hat dir die Party gefallen? Jein, das Essen war gut, die Musik nicht.', 'از مهمانی خوشت آمد؟ هم آره هم نه؛ غذا خوب بود، موسیقی نه.'], note: 'ترکیب ja و nein؛ شوخ و خیلی آلمانی.' },
        { de: 'Von mir aus.', lit: '«از طرف من»', fa: 'باشه، من مشکلی ندارم (بی‌اشتیاق).', freq: 3, reg: 'informal', lv: 'B1', ex: ['Von mir aus können wir auch später essen.', 'من مشکلی ندارم، می‌توانیم دیرتر هم غذا بخوریم.'], note: 'معمولاً یعنی «برایم مهم نیست، هرطور تو بخواهی». با لحن سرد کمی بی‌حوصله به نظر می‌رسد.', alt: ['Meinetwegen.'] },
        { de: 'Meinetwegen.', lit: '«به خاطر من»', fa: 'باشه، هرطور بخواهی (بی‌اشتیاق).', freq: 2, reg: 'informal', lv: 'B1', ex: ['Meinetwegen, dann gehen wir eben ins Kino.', 'باشه، پس می‌رویم سینما.'] },
        { de: 'Mir egal.', fa: 'برایم فرقی نمی‌کند.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Pizza oder Pasta? Mir egal.', 'پیتزا یا پاستا؟ برایم فرقی نمی‌کند.'], note: 'ممکن است بی‌ادبانه به نظر برسد. مهربان‌ترش: Mir ist beides recht (هر دو برایم خوب است).', alt: ['Mir ist beides recht.'] },
        { de: 'Wenn du meinst.', lit: '«اگر تو فکر می‌کنی»', fa: 'هرطور خودت می‌دانی (ولی من قانع نیستم).', freq: 3, reg: 'informal', lv: 'B1', ex: ['Wenn du meinst, dann machen wir es eben so.', 'هرطور خودت می‌دانی، پس همین‌طور انجامش می‌دهیم.'] },
        { de: 'Da ist was dran.', lit: '«یک چیزی رویش هست»', fa: 'بی‌راه نمی‌گویی؛ حرفت حساب است.', freq: 3, reg: 'informal', lv: 'B1', ex: ['Da ist was dran, wir sollten das noch mal prüfen.', 'بی‌راه نمی‌گویی، باید یک بار دیگر بررسی‌اش کنیم.'] },
      ],
    },
    {
      title: 'مخالفت مؤدبانه',
      phrases: [
        { de: 'Das sehe ich anders.', lit: '«این را جور دیگری می‌بینم»', fa: 'من جور دیگری فکر می‌کنم.', freq: 3, reg: 'neutral', lv: 'B1', ex: ['Das sehe ich anders, ich finde den Plan gut.', 'من جور دیگری فکر می‌کنم، به نظرم نقشه خوب است.'] },
        { de: 'Da bin ich anderer Meinung.', fa: 'من نظر دیگری دارم.', freq: 2, reg: 'neutral', lv: 'B1', ex: ['Da bin ich anderer Meinung, das ist zu riskant.', 'من نظر دیگری دارم، این زیادی پرخطر است.'] },
        { de: 'Ich weiß nicht so recht.', lit: '«زیاد درست نمی‌دانم»', fa: 'مطمئن نیستم؛ دودلم.', freq: 3, reg: 'informal', lv: 'B1', ex: ['Ich weiß nicht so recht, ob das eine gute Idee ist.', 'مطمئن نیستم این فکر خوبی باشد.'] },
        { de: 'Ich bin mir da nicht so sicher.', fa: 'راستش مطمئن نیستم.', freq: 3, reg: 'neutral', lv: 'B1', ex: ['Ich bin mir da nicht so sicher, ob er recht hat.', 'راستش مطمئن نیستم که حق با او باشد.'] },
        { de: 'Das stimmt so nicht ganz.', lit: '«این این‌طور کاملاً درست نیست»', fa: 'این کاملاً درست نیست.', freq: 2, reg: 'neutral', lv: 'B1', ex: ['Das stimmt so nicht ganz, der Termin ist am Freitag.', 'این کاملاً درست نیست، قرار جمعه است.'] },
        { de: 'Na ja.', fa: 'خب… (با تردید)', freq: 3, reg: 'informal', lv: 'A2', ex: ['Hat dir der Film gefallen? Na ja, es ging so.', 'از فیلم خوشت آمد؟ خب… بد نبود.'], note: 'وقتی نمی‌خواهی رک بگویی «نه».' },
        { de: 'Es geht so.', lit: '«این‌طوری می‌رود»', fa: 'بد نیست؛ معمولی است.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Wie war die Party? Es ging so.', 'مهمانی چطور بود؟ معمولی بود.'] },
      ],
    },
    {
      title: 'مخالفت تند',
      phrases: [
        { de: 'Auf keinen Fall!', fa: 'به هیچ وجه!', freq: 3, reg: 'neutral', lv: 'A2', ex: ['Leihst du ihm dein Auto? Auf keinen Fall!', 'ماشینت را به او قرض می‌دهی؟ به هیچ وجه!'] },
        { de: 'Kommt nicht in Frage!', lit: '«در سؤال نمی‌آید!»', fa: 'اصلاً حرفش را نزن! امکان ندارد!', freq: 3, reg: 'informal', lv: 'B1', ex: ['Du willst um drei Uhr nachts nach Hause kommen? Kommt nicht in Frage!', 'می‌خواهی ساعت سه نصف شب برگردی خانه؟ اصلاً حرفش را نزن!'] },
        { de: 'Nie im Leben!', lit: '«هرگز در زندگی!»', fa: 'عمراً!', freq: 3, reg: 'informal', lv: 'A2', ex: ['Ich soll Fallschirm springen? Nie im Leben!', 'من چتربازی کنم؟ عمراً!'] },
        { de: 'Das kannst du vergessen!', lit: '«این را می‌توانی فراموش کنی!»', fa: 'خوابش را ببینی! فکرش را هم نکن!', freq: 3, reg: 'informal', lv: 'B1', ex: ['Dass ich am Sonntag arbeite, kannst du vergessen!', 'این‌که یکشنبه کار کنم را خوابش را ببینی!'] },
        { de: 'Ich denk nicht dran!', lit: '«به آن فکر نمی‌کنم!»', fa: 'عمراً این کار را بکنم!', freq: 2, reg: 'informal', lv: 'B1', ex: ['Ich soll mich entschuldigen? Ich denk nicht dran!', 'من عذرخواهی کنم؟ عمراً!'] },
        { de: 'So ein Quatsch!', fa: 'چه حرف مزخرفی!', freq: 3, reg: 'informal', lv: 'B1', ex: ['So ein Quatsch, das glaubt doch keiner!', 'چه حرف مزخرفی، هیچ‌کس این را باور نمی‌کند!'], note: 'تند است؛ بین دوستان رایج، جلوی رئیس نه.', alt: ['Quatsch!', 'Blödsinn!'] },
        { de: 'Du spinnst wohl!', lit: '«لابد داری دیوانه می‌شوی!»', fa: 'مگر دیوانه شده‌ای!', freq: 2, reg: 'informal', lv: 'B1', ex: ['Du spinnst wohl, ich zahle doch keine hundert Euro dafür!', 'مگر دیوانه شده‌ای، من که برایش صد یورو نمی‌دهم!'], note: 'فقط با آدم‌های نزدیک؛ به غریبه توهین است.' },
      ],
    },
    {
      title: 'نظر دادن',
      phrases: [
        { de: 'Meiner Meinung nach', lit: '«طبق نظر من»', fa: 'به نظر من', freq: 3, reg: 'neutral', lv: 'A2', ex: ['Meiner Meinung nach ist das zu teuer.', 'به نظر من این زیادی گران است.'], note: 'بعدش فعل بلافاصله می‌آید: Meiner Meinung nach ist …' },
        { de: 'Ich finde es gut.', fa: 'به نظرم خوب است.', freq: 3, reg: 'neutral', lv: 'A1', ex: ['Ich finde es gut, dass du hilfst.', 'به نظرم خوب است که کمک می‌کنی.'], note: 'finden در این‌جا یعنی «به نظر رسیدن»، نه «پیدا کردن».' },
        { de: 'Ehrlich gesagt', lit: '«صادقانه گفته‌شده»', fa: 'راستش را بخواهی', freq: 3, reg: 'neutral', lv: 'A2', ex: ['Ehrlich gesagt habe ich keine Lust.', 'راستش را بخواهی حوصله ندارم.'] },
        { de: 'Wenn du mich fragst', lit: '«اگر از من بپرسی»', fa: 'اگر نظر مرا بخواهی', freq: 3, reg: 'informal', lv: 'B1', ex: ['Wenn du mich fragst, war das ein Fehler.', 'اگر نظر مرا بخواهی، اشتباه بود.'] },
        { de: 'Soweit ich weiß', fa: 'تا جایی که من می‌دانم', freq: 3, reg: 'neutral', lv: 'B1', ex: ['Soweit ich weiß, ist das Geschäft heute geschlossen.', 'تا جایی که من می‌دانم، مغازه امروز بسته است.'] },
        { de: 'Das ist Geschmackssache.', lit: '«این موضوع سلیقه است»', fa: 'سلیقه‌ای است.', freq: 2, reg: 'neutral', lv: 'B1', ex: ['Ob das schön ist? Das ist Geschmackssache.', 'این‌که قشنگ است؟ سلیقه‌ای است.'] },
        { de: 'Keine Ahnung.', lit: '«هیچ تصوری نه»', fa: 'نمی‌دانم؛ هیچ نظری ندارم.', freq: 3, reg: 'informal', lv: 'A1', ex: ['Wo ist mein Schlüssel? Keine Ahnung.', 'کلیدم کجاست؟ نمی‌دانم.'], note: 'رایج و خودمانی. مؤدبانه‌اش: Das weiß ich leider nicht.' },
      ],
    },
    {
      title: 'شک و قانع شدن',
      phrases: [
        { de: 'Bist du sicher?', fa: 'مطمئنی؟', freq: 3, reg: 'neutral', lv: 'A1', ex: ['Bist du sicher, dass die Tür zu ist?', 'مطمئنی در بسته است؟'] },
        { de: 'Das bezweifle ich.', fa: 'شک دارم.', freq: 2, reg: 'neutral', lv: 'B1', ex: ['Ob er pünktlich kommt? Das bezweifle ich.', 'این‌که سر وقت بیاید؟ شک دارم.'] },
        { de: 'Wer’s glaubt, wird selig.', lit: '«هر کس باورش کند، رستگار می‌شود»', fa: 'آره جون خودت! (یعنی باور نمی‌کنم)', freq: 2, reg: 'informal', lv: 'B2', ex: ['Er sagt, er war die ganze Zeit in der Bibliothek. Wer’s glaubt, wird selig.', 'می‌گوید تمام وقت در کتابخانه بوده. آره جون خودش!'], note: 'طعنه‌آمیز است.' },
        { de: 'Mal sehen.', lit: '«ببینیم»', fa: 'ببینیم چه می‌شود.', freq: 3, reg: 'informal', lv: 'A2', ex: ['Kommst du morgen? Mal sehen.', 'فردا می‌آیی؟ ببینیم چه می‌شود.'], note: 'گاهی مؤدبانه یعنی «احتمالاً نه».' },
        { de: 'Du hast mich überzeugt.', fa: 'قانعم کردی.', freq: 2, reg: 'neutral', lv: 'A2', ex: ['Okay, du hast mich überzeugt, wir nehmen den Zug.', 'باشه، قانعم کردی؛ با قطار می‌رویم.'] },
        { de: 'Na gut.', fa: 'باشه دیگر.', freq: 3, reg: 'informal', lv: 'A1', ex: ['Na gut, dann komme ich eben mit.', 'باشه دیگر، پس من هم می‌آیم.'], note: 'وقتی بالاخره کوتاه می‌آیی.' },
      ],
    },
  ],
}

export const talkPacks = [talkFeelings, talkOpinions]
