/* ==========================================================================
   بيانات الدروس الجديدة (22–26): going to · will · أزمنة المستقبل · المجهول
   بتحمّل بعد data.js وقبل app.js — بتضيف على الموجود مش بتستبدله
   ========================================================================== */

window.EN_LESSONS.push(
  { n: 22, sec: 'grammar', title: 'المستقبل بـ going to: الخطط والتنبؤ', short: 'going to', en: 'The future with “going to”',
    level: 'A1–A2', time: '11 دقيقة',
    desc: 'التكوين be + going to + مصدر، الخطط اللي اتقررت قبل الكلام، التنبؤ اللي له دليل في الحاضر، والسؤال والنفي.' },
  { n: 23, sec: 'grammar', title: 'المستقبل بـ will والفرق بينه وبين going to', short: 'will × going to', en: 'The future with “will” — and how it differs from “going to”',
    level: 'A1–A2', time: '12 دقيقة',
    desc: 'will مع التوقع والقرار اللحظي والعرض والوعد، وthink وshall، وجدول بيحسم الاختيار بين will وgoing to.' },
  { n: 24, sec: 'grammar', title: 'المضارع للمستقبل والمستقبل المستمر والتام', short: 'أزمنة المستقبل', en: 'The present for future events, future continuous and future perfect',
    level: 'A2', time: '13 دقيقة',
    desc: 'الجداول بالمضارع البسيط، الترتيبات بالمضارع المستمر، will be + ing، will have + pp، والمستقبل في الماضي.' },
  { n: 25, sec: 'grammar', title: 'Active & Passive: القاعدة وتحويل الأزمنة', short: 'Active & Passive', en: 'Active and passive voice — the rule and every tense',
    level: 'A2', time: '13 دقيقة',
    desc: 'الفرق بين الصوتين، خطوات التحويل، وجدول كل الأزمنة من المضارع البسيط للمودال بيرفكت، مع تمارين المحاضرة محلولة.' },
  { n: 26, sec: 'grammar', title: 'Passive 1: is done / was done', short: 'is done / was done', en: 'Passive 1 — is done / was done (Units 42–43)',
    level: 'A2', time: '12 دقيقة',
    desc: 'المجهول في المضارع والماضي، إمتى نحط by وإمتى نشيله، التصريف الثالث الشاذ، والصيغ المتقدمة been being done.' }
);

window.EN_QUIZ[22] = [
  { q: '<span class="en">I’m going to go see a play this weekend.</span> — خطة ولا تنبؤ؟', o: ['خطة مستقبلية (future plan)', 'تنبؤ (prediction)', 'حقيقة في الحاضر', 'طلب'], a: 0, why: '<span class="en">this weekend</span> + قرار جاهز = خطة، والخطة بتتقال بـ<span class="en">going to</span>.' },
  { q: '<span class="en">Kirsty’s going to fail her exams again.</span> — خطة ولا تنبؤ؟', o: ['تنبؤ (prediction)', 'خطة مستقبلية', 'وعد', 'سؤال'], a: 0, why: 'دي نتيجة متوقعة، مش حاجة كيرستي خططت تعملها.' },
  { q: '<span class="en">That child’s going to fall off the wall.</span> — ليه going to؟', o: ['لأن فيه دليل في الحاضر (الطفل فوق السور)', 'لأنها خطة', 'لأنها وعد', 'لأنها جدول مواعيد'], a: 0, why: 'التنبؤ بـ<span class="en">going to</span> لازم يكون قدامك دليل في اللحظة.' },
  { q: 'كمّل: <span class="en">My son ___ for us tonight.</span>', o: ['<span class="en">is going to cook</span>', '<span class="en">going to cook</span>', '<span class="en">is going to cooking</span>', '<span class="en">will cooking</span>'], a: 0, why: '<span class="en">be</span> لازم تتحط: <span class="en">is + going to + cook</span>.' },
  { q: 'كمّل: <span class="en">Katie ___ us next year.</span>', o: ['<span class="en">isn’t going to teach</span>', '<span class="en">don’t going to teach</span>', '<span class="en">not going to teach</span>', '<span class="en">isn’t going to teaching</span>'], a: 0, why: 'النفي بعد <span class="en">be</span>: <span class="en">isn’t going to + مصدر</span>.' },
  { q: 'كمّل: <span class="en">It looks like it ___ again.</span>', o: ['<span class="en">is going to rain</span>', '<span class="en">going to rain</span>', '<span class="en">is going rain</span>', '<span class="en">will raining</span>'], a: 0, why: '<span class="en">It looks like</span> = دليل في الحاضر، والتكوين <span class="en">is going to + rain</span>.' },
  { q: 'حوّل لسؤال: <span class="en">Fiona is going to teach us about statistics.</span>', o: ['<span class="en">Is Fiona going to teach us about statistics?</span>', '<span class="en">Fiona is going to teach us about statistics?</span>', '<span class="en">Does Fiona going to teach us about statistics?</span>', '<span class="en">Is Fiona going teach us about statistics?</span>'], a: 0, why: 'السؤال بنقل <span class="en">is</span> قبل الفاعل، والباقي زي ما هو.' },
  { q: 'كمّل: <span class="en">___ they ___ another song for us?</span>', o: ['<span class="en">Are / going to sing</span>', '<span class="en">Do / going to sing</span>', '<span class="en">Are / going to singing</span>', '<span class="en">Is / going to sing</span>'], a: 0, why: '<span class="en">they</span> تاخد <span class="en">are</span>، والفعل بعد <span class="en">going to</span> في مصدره.' },
  { q: 'أنهي جملة مكتوبة صح؟', o: ['<span class="en">I am going to buy a new car.</span>', '<span class="en">I am going to bought a new car.</span>', '<span class="en">I going to buy a new car.</span>', '<span class="en">I am going to buying a new car.</span>'], a: 0, why: '<span class="en">am + going to + مصدر</span>. والباقي فيه ماضي أو <span class="en">ing</span> أو ناقص <span class="en">be</span>.' },
  { q: '<span class="en">Look at those clouds! It ___ rain.</span>', o: ['<span class="en">is going to</span>', '<span class="en">will be</span>', '<span class="en">is</span>', '<span class="en">was going to</span>'], a: 0, why: 'فيه دليل قدامك (السحاب)، فالتنبؤ بـ<span class="en">going to</span> مش <span class="en">will</span>.' }
];

window.EN_QUIZ[23] = [
  { q: 'كمّل: <span class="en">Ronaldo ___ to bed before midnight.</span>', o: ['<span class="en">won’t go</span>', '<span class="en">won’t goes</span>', '<span class="en">doesn’t will go</span>', '<span class="en">not will go</span>'], a: 0, why: 'نفي <span class="en">will</span> = <span class="en">won’t + مصدر</span>، و<span class="en">will</span> مابتاخدش <span class="en">s</span>.' },
  { q: 'كمّل: <span class="en">My car broke down, so I ___ the train to work today.</span>', o: ['<span class="en">’ll take</span>', '<span class="en">’m going to take</span>', '<span class="en">take</span>', '<span class="en">took</span>'], a: 0, why: 'قرار اتاخد في اللحظة بسبب عطل مفاجئ ← <span class="en">will</span> (أقرب إجابة)، مش خطة قديمة.' },
  { q: 'كمّل: <span class="en">The kids ___ a great time in Florida next summer.</span>', o: ['<span class="en">will have</span>', '<span class="en">will has</span>', '<span class="en">will having</span>', '<span class="en">are will have</span>'], a: 0, why: '<span class="en">will + مصدر</span>، ومفيش تغيير مع الفاعل.' },
  { q: '<span class="en">Don’t worry, I’ll make sure I get there in time for your show.</span> — إيه نوع will هنا؟', o: ['وعد (promise)', 'تنبؤ (prediction)', 'عرض (offer)', 'قرار لحظي (decision)'], a: 0, why: '<span class="en">Don’t worry … I’ll make sure</span> = طمأنة ووعد.' },
  { q: '<span class="en">It’s such a hot day. I’ll have some ice cream, too.</span> — نوع will؟', o: ['قرار لحظي (decision)', 'وعد', 'تنبؤ', 'عرض'], a: 0, why: 'قرر في اللحظة بعد ما شاف الفكرة.' },
  { q: '<span class="en">Make sure you take a coat. It’ll be cold tonight.</span> — نوع will؟', o: ['تنبؤ (prediction)', 'عرض', 'وعد', 'قرار لحظي'], a: 0, why: 'توقع من غير دليل قدامك، فـ<span class="en">will</span>.' },
  { q: '<span class="en">I’ll look after your dog for you while you’re on vacation if you want.</span> — نوع will؟', o: ['عرض مساعدة (offer)', 'وعد', 'تنبؤ', 'قرار لحظي'], a: 0, why: 'بيعرض يعمل حاجة لحد تاني.' },
  { q: 'أنهي جملة صحيحة للنفي مع think؟', o: ['<span class="en">I don’t think it’ll snow today.</span>', '<span class="en">I think it won’t snow today.</span>', '<span class="en">I don’t think it will snows today.</span>', '<span class="en">I not think it will snow today.</span>'], a: 0, why: 'النفي الطبيعي على <span class="en">think</span>: <span class="en">I don’t think it’ll …</span>' },
  { q: 'رتّب: <span class="en">probably / they / will / go to the beach / if / it’s sunny</span>', o: ['<span class="en">They will probably go to the beach if it’s sunny.</span>', '<span class="en">They probably will go to the beach if it’s sunny.</span>', '<span class="en">They will go probably to the beach if it’s sunny.</span>', '<span class="en">Probably they will go to the beach if it’s sunny.</span>'], a: 0, why: '<span class="en">probably</span> بتتحط بعد <span class="en">will</span> وقبل الفعل.' },
  { q: '<span class="en">It’s so hot in here. ___ I open a window?</span>', o: ['<span class="en">Shall</span>', '<span class="en">Will</span>', '<span class="en">Do</span>', '<span class="en">Am</span>'], a: 0, why: '<span class="en">Shall I …?</span> = عرض، و<span class="en">shall</span> مع <span class="en">I / we</span>.' }
];

window.EN_QUIZ[24] = [
  { q: '<span class="en">The next train to Liverpool departs in three hours.</span> — حاضر ولا مستقبل؟', o: ['مستقبل', 'حاضر', 'ماضي', 'مش واضح'], a: 0, why: '<span class="en">in three hours</span> + جدول القطر ← مضارع بسيط بمعنى مستقبل.' },
  { q: '<span class="en">Kevin lives in a large house in Dublin.</span> — حاضر ولا مستقبل؟', o: ['حاضر', 'مستقبل', 'ماضي', 'أمر'], a: 0, why: 'مفيش كلمة زمن مستقبلي، فالجملة عن الحاضر.' },
  { q: '<span class="en">The store closes early tomorrow because it’s Sunday.</span> — حاضر ولا مستقبل؟', o: ['مستقبل', 'حاضر', 'ماضي', 'شرط'], a: 0, why: '<span class="en">tomorrow</span> + مواعيد المتجر ← مستقبل بالمضارع البسيط.' },
  { q: 'صحّح: <span class="en">Polly is having an exam next week.</span>', o: ['<span class="en">Polly has an exam next week.</span>', '<span class="en">Polly have an exam next week.</span>', '<span class="en">Polly is have an exam next week.</span>', '<span class="en">Polly will having an exam next week.</span>'], a: 0, why: 'الامتحان موعد مجدول ← مضارع بسيط <span class="en">has</span>.' },
  { q: 'صحّح: <span class="en">The train from Glasgow arrive at 10:15pm.</span>', o: ['<span class="en">The train from Glasgow arrives at 10:15pm.</span>', '<span class="en">The train from Glasgow are arriving at 10:15pm.</span>', '<span class="en">The train from Glasgow arrive to 10:15pm.</span>', '<span class="en">The train from Glasgow will arrives at 10:15pm.</span>'], a: 0, why: 'الفاعل مفرد غايب ← <span class="en">arrives</span>.' },
  { q: 'صحّح: <span class="en">Everyone is going to be watch the World Cup.</span>', o: ['<span class="en">Everyone is going to be watching the World Cup.</span>', '<span class="en">Everyone is going to watching the World Cup.</span>', '<span class="en">Everyone going to be watch the World Cup.</span>', '<span class="en">Everyone will be watch the World Cup.</span>'], a: 0, why: 'المستمر بعد <span class="en">be</span> لازم <span class="en">ing</span>.' },
  { q: 'صحّح: <span class="en">We’ll all relaxing on the beach next week!</span>', o: ['<span class="en">We’ll all be relaxing on the beach next week!</span>', '<span class="en">We’ll all relaxing be on the beach next week!</span>', '<span class="en">We’re all will relaxing on the beach next week!</span>', '<span class="en">We’ll all relax be on the beach next week!</span>'], a: 0, why: 'التكوين <span class="en">will be + ing</span>، وناقص <span class="en">be</span>.' },
  { q: 'كمّل: <span class="en">By four o’clock, we ___ here for two hours.</span>', o: ['<span class="en">will have been waiting</span>', '<span class="en">will be waiting</span>', '<span class="en">will have wait</span>', '<span class="en">are waiting</span>'], a: 0, why: 'مدة + <span class="en">by</span> ← مستقبل تام مستمر <span class="en">will have been + ing</span>.' },
  { q: 'كمّل: <span class="en">Amelia ___ to Cairo by the end of September.</span>', o: ['<span class="en">will have moved</span>', '<span class="en">will moving</span>', '<span class="en">will have move</span>', '<span class="en">is moving</span>'], a: 0, why: '<span class="en">by the end of September</span> ← المستقبل التام <span class="en">will have + moved</span>.' },
  { q: 'حوّل للماضي: <span class="en">I’m going to become a doctor if I get the grades.</span>', o: ['<span class="en">I was going to become a doctor if I got the grades.</span>', '<span class="en">I am going to became a doctor if I got the grades.</span>', '<span class="en">I would going to become a doctor if I get the grades.</span>', '<span class="en">I was going to became a doctor if I get the grades.</span>'], a: 0, why: 'المستقبل في الماضي: <span class="en">is going to → was going to</span>، والشرط بيرجع للماضي.' }
];

window.EN_QUIZ[25] = [
  { q: 'حوّل للمجهول: <span class="en">The girl ate a strawberry.</span>', o: ['<span class="en">A strawberry was eaten by the girl.</span>', '<span class="en">A strawberry is eaten by the girl.</span>', '<span class="en">A strawberry was ate by the girl.</span>', '<span class="en">A strawberry eaten by the girl.</span>'], a: 0, why: 'ماضي بسيط ← <span class="en">was + eaten</span>، والفاعل بعد <span class="en">by</span>.' },
  { q: 'حوّل للمجهول: <span class="en">Researchers created AI.</span>', o: ['<span class="en">AI was created.</span>', '<span class="en">AI is created.</span>', '<span class="en">AI was create.</span>', '<span class="en">AI created by researchers.</span>'], a: 0, why: 'ماضي بسيط + <span class="en">created</span> هو التصريف الثالث أصلًا.' },
  { q: 'حوّل للمجهول: <span class="en">He is solving the problem.</span>', o: ['<span class="en">The problem is being solved.</span>', '<span class="en">The problem is solved.</span>', '<span class="en">The problem was being solved.</span>', '<span class="en">The problem has been solved.</span>'], a: 0, why: 'مضارع مستمر ← <span class="en">is being + pp</span>.' },
  { q: 'حوّل للمجهول: <span class="en">He was testing the new computer.</span>', o: ['<span class="en">The new computer was being tested.</span>', '<span class="en">The new computer was tested.</span>', '<span class="en">The new computer is being tested.</span>', '<span class="en">The new computer has been tested.</span>'], a: 0, why: 'ماضي مستمر ← <span class="en">was being + pp</span>.' },
  { q: 'حوّل للمجهول: <span class="en">She had discovered a dangerous virus.</span>', o: ['<span class="en">A dangerous virus had been discovered.</span>', '<span class="en">A dangerous virus has been discovered.</span>', '<span class="en">A dangerous virus was being discovered.</span>', '<span class="en">A dangerous virus had discovered.</span>'], a: 0, why: 'ماضي تام ← <span class="en">had been + pp</span>.' },
  { q: 'حوّل للمجهول: <span class="en">She should write a letter.</span>', o: ['<span class="en">A letter should be written.</span>', '<span class="en">A letter should been written.</span>', '<span class="en">A letter should is written.</span>', '<span class="en">A letter should be wrote.</span>'], a: 0, why: 'بعد المودال: <span class="en">should be + pp</span>.' },
  { q: 'حوّل للمجهول: <span class="en">She must have written a letter.</span>', o: ['<span class="en">A letter must have been written.</span>', '<span class="en">A letter must been written.</span>', '<span class="en">A letter must have wrote.</span>', '<span class="en">A letter must be written.</span>'], a: 0, why: 'مودال بيرفكت ← <span class="en">must have been + pp</span>.' },
  { q: '<span class="en">That dog is going to ___ a car one of these days.</span>', o: ['<span class="en">be killed by</span>', '<span class="en">be killed for</span>', '<span class="en">have killed by</span>', '<span class="en">is killed by</span>'], a: 0, why: 'بعد <span class="en">going to</span>: <span class="en">be + pp</span>.' },
  { q: '<span class="en">The washing ___ by my mother every day for the last twenty years.</span>', o: ['<span class="en">has been done</span>', '<span class="en">is done</span>', '<span class="en">was doing</span>', '<span class="en">will be done</span>'], a: 0, why: '<span class="en">for the last twenty years</span> ← مضارع تام مجهول.' },
  { q: '<span class="en">The eclipse ___ by everybody.</span>', o: ['<span class="en">will be seen</span>', '<span class="en">will see</span>', '<span class="en">has seen</span>', '<span class="en">is going to see</span>'], a: 0, why: 'الكسوف هو اللي بيتشاف ← <span class="en">will be seen</span>.' }
];

window.EN_QUIZ[26] = [
  { q: 'حوّل للمجهول: <span class="en">Somebody cleans this room every day.</span>', o: ['<span class="en">This room is cleaned every day.</span>', '<span class="en">This room was cleaned every day.</span>', '<span class="en">This room cleans every day.</span>', '<span class="en">This room is cleaning every day.</span>'], a: 0, why: 'مضارع بسيط ← <span class="en">is + cleaned</span>.' },
  { q: 'حوّل للمجهول: <span class="en">Somebody cleaned this room yesterday.</span>', o: ['<span class="en">This room was cleaned yesterday.</span>', '<span class="en">This room is cleaned yesterday.</span>', '<span class="en">This room were cleaned yesterday.</span>', '<span class="en">This room has cleaned yesterday.</span>'], a: 0, why: '<span class="en">yesterday</span> ← ماضي بسيط <span class="en">was + cleaned</span>.' },
  { q: 'كمّل: <span class="en">Cheese ___ from milk.</span>', o: ['<span class="en">is made</span>', '<span class="en">is make</span>', '<span class="en">was make</span>', '<span class="en">makes</span>'], a: 0, why: 'حقيقة عامة ← مضارع مجهول <span class="en">is made</span>.' },
  { q: 'كمّل: <span class="en">The roof of the building ___ in a storm a few days ago.</span>', o: ['<span class="en">was damaged</span>', '<span class="en">is damaged</span>', '<span class="en">were damaged</span>', '<span class="en">has damaged</span>'], a: 0, why: '<span class="en">a few days ago</span> ← ماضي مجهول، والفاعل مفرد ← <span class="en">was</span>.' },
  { q: 'كمّل: <span class="en">In the US, elections for president ___ every four years.</span>', o: ['<span class="en">are held</span>', '<span class="en">is held</span>', '<span class="en">are holding</span>', '<span class="en">were held</span>'], a: 0, why: '<span class="en">elections</span> جمع + <span class="en">every four years</span> ← <span class="en">are held</span>.' },
  { q: 'كمّل: <span class="en">How ___ this word ___?</span>', o: ['<span class="en">is / pronounced</span>', '<span class="en">does / pronounced</span>', '<span class="en">is / pronounce</span>', '<span class="en">was / pronounce</span>'], a: 0, why: 'سؤال مجهول: <span class="en">How is this word pronounced?</span>' },
  { q: 'كمّل: <span class="en">I haven’t received the letter yet. It might ___ to the wrong address.</span>', o: ['<span class="en">have been sent</span>', '<span class="en">been sent</span>', '<span class="en">have sent</span>', '<span class="en">be send</span>'], a: 0, why: 'بعد <span class="en">might</span>: <span class="en">have been + pp</span>.' },
  { q: 'كمّل: <span class="en">The room ___ at the moment.</span>', o: ['<span class="en">is being cleaned</span>', '<span class="en">is cleaned</span>', '<span class="en">has been cleaned</span>', '<span class="en">cleans</span>'], a: 0, why: '<span class="en">at the moment</span> ← مستمر مجهول <span class="en">is being + pp</span>.' },
  { q: 'كمّل: <span class="en">We ___ by a loud noise during the night.</span>', o: ['<span class="en">were woken up</span>', '<span class="en">were woke up</span>', '<span class="en">was woken up</span>', '<span class="en">woke up</span>'], a: 0, why: '<span class="en">we</span> ← <span class="en">were</span>، والتصريف الثالث <span class="en">woken</span>.' },
  { q: 'كمّل: <span class="en">This house ___ by my grandfather.</span>', o: ['<span class="en">was built</span>', '<span class="en">was build</span>', '<span class="en">is build</span>', '<span class="en">built</span>'], a: 0, why: '<span class="en">build → built</span>، والفاعل مهم فبنحطه بعد <span class="en">by</span>.' }
];

window.EN_DRILL[22] = [
  { t: 'match', q: 'وصّل الجملة بسبب استخدام going to', pairs: [['I’m going to travel in July', 'خطة اتقررت قبل الكلام'], ['Look at the sky! It’s going to rain', 'تنبؤ بدليل في الحاضر'], ['Is she going to come?', 'سؤال'], ['He isn’t going to sell it', 'نفي']]},
  { t: 'fill', q: 'كمّل بالفعل الصح: <span class="en">It’s going to ___ (rain) soon.</span>', a: ['rain'], hint: 'الفعل في مصدره', why: 'بعد <span class="en">going to</span> الفعل في مصدره من غير <span class="en">to</span> أو <span class="en">ing</span>.' },
  { t: 'order', q: 'رتّب الكلمات: جملة خطة بـ going to', words: ['She', 'is', 'going', 'to', 'sell', 'her', 'car'], a: 'She is going to sell her car', why: 'الفاعل ثم be ثم going to ثم المصدر.' }
];

window.EN_DRILL[23] = [
  { t: 'match', q: 'وصّل الجملة بنوع will', pairs: [['I’ll carry that bag for you', 'عرض'], ['Don’t worry, I’ll call you tonight', 'وعد'], ['It’ll be cold tonight', 'توقع'], ['Oh, it’s raining! I’ll take my umbrella', 'قرار لحظي']]},
  { t: 'fill', q: 'كمّل: <span class="en">My car broke down, so I ___ take the train.</span> (اختصار will)', a: ['’ll', "'ll", 'will'], hint: 'اختصار', why: 'قرار لحظي ← <span class="en">I’ll take</span>.' },
  { t: 'order', q: 'رتّب: probably في مكانها الصح', words: ['They', 'will', 'probably', 'go', 'to', 'the', 'beach'], a: 'They will probably go to the beach', why: '<span class="en">probably</span> بعد <span class="en">will</span> وقبل الفعل.' }
];

window.EN_DRILL[24] = [
  { t: 'match', q: 'وصّل الصيغة بمعناها', pairs: [['The train arrives at 10pm', 'جدول في المضارع البسيط'], ['I’m seeing him tomorrow', 'ترتيب مؤكد'], ['I’ll be studying all night', 'حاجة هتكون شغّالة'], ['I’ll have finished by June', 'خلصت قبل وقت']]},
  { t: 'fill', q: 'كمّل: <span class="en">By next week, she ___ finished the project.</span> (فعل مساعد واحد)', a: ['will have', 'will’ve', "will've"], hint: 'فعلين مساعدين', why: 'المستقبل التام: <span class="en">will have + pp</span>.' },
  { t: 'order', q: 'رتّب: المستقبل المستمر', words: ['This', 'time', 'next', 'week', 'we', 'will', 'be', 'walking', 'in', 'the', 'Andes'], a: 'This time next week we will be walking in the Andes', why: '<span class="en">will be + ing</span> للحاجة اللي هتكون شغّالة.' }
];

window.EN_DRILL[25] = [
  { t: 'match', q: 'وصّل الزمن بشكل be في المجهول', pairs: [['present simple', 'is + pp'], ['past simple', 'was + pp'], ['present continuous', 'is being + pp'], ['present perfect', 'has been + pp']]},
  { t: 'fill', q: 'كمّل: <span class="en">The problem ___ (solve) at the moment.</span> — كلمة واحدة مع ing', a: ['is being solved', 'is being'], hint: 'مضارع مستمر مجهول', why: '<span class="en">at the moment</span> ← <span class="en">is being solved</span>.' },
  { t: 'order', q: 'رتّب جملة مجهولة في الماضي', words: ['A', 'letter', 'was', 'written', 'by', 'her'], a: 'A letter was written by her', why: 'المفعول في الأول، و<span class="en">was + written</span>، والفاعل بعد <span class="en">by</span>.' }
];

window.EN_DRILL[26] = [
  { t: 'match', q: 'وصّل التركيب بالمثال', pairs: [['is done', 'The room is cleaned every day'], ['was done', 'The room was cleaned yesterday'], ['is being done', 'The room is being cleaned now'], ['has been done', 'The room has been cleaned already']]},
  { t: 'fill', q: 'كمّل: <span class="en">Cheese ___ made from milk.</span> (فعل be واحد)', a: ['is'], hint: 'مضارع', why: '<span class="en">Cheese</span> مفرد ← <span class="en">is made</span>.' },
  { t: 'order', q: 'رتّب جملة مجهولة فيها by', words: ['This', 'house', 'was', 'built', 'by', 'my', 'grandfather'], a: 'This house was built by my grandfather', why: '<span class="en">was + built</span>، والفاعل بعد <span class="en">by</span>.' }
];

window.EN_GLOSSARY.push(
  { w: 'going to', p: 'جوينج تُو', ar: 'هيعمل (خطة أو تنبؤ)', ex: 'We are going to cook dinner tonight.', cat: 'الأزمنة' },
  { w: 'plan', p: 'پلان', ar: 'خطة', ex: 'It’s a future plan, not a prediction.', cat: 'الأزمنة' },
  { w: 'prediction', p: 'پرِدِكشِن', ar: 'تنبؤ', ex: 'Look at those clouds — that’s a prediction.', cat: 'الأزمنة' },
  { w: 'evidence', p: 'إِڤِدِنس', ar: 'دليل', ex: 'Going to is used when there is evidence now.', cat: 'الأزمنة' },
  { w: 'promise', p: 'پرومِس', ar: 'وعد', ex: 'Don’t worry, I’ll be careful — that’s a promise.', cat: 'الأزمنة' },
  { w: 'offer', p: 'أوڤَر', ar: 'عرض مساعدة', ex: 'I’ll carry that bag for you.', cat: 'الأزمنة' },
  { w: 'decision', p: 'دِسِيجِن', ar: 'قرار', ex: 'Oh, it’s raining! I’ll take my umbrella.', cat: 'الأزمنة' },
  { w: 'timetable', p: 'تايمتيبل', ar: 'جدول مواعيد', ex: 'The train arrives at 10pm tonight.', cat: 'الأزمنة' },
  { w: 'arrangement', p: 'أرينجمِنت', ar: 'ترتيب مؤكد', ex: 'I’m seeing him tomorrow.', cat: 'الأزمنة' },
  { w: 'future perfect', p: 'فيوتشر پِرفِكت', ar: 'المستقبل التام', ex: 'They will have built it by January.', cat: 'الأزمنة' },
  { w: 'active voice', p: 'أكتِڤ ڤويس', ar: 'المبني للمعلوم', ex: 'The girl ate a strawberry.', cat: 'التراكيب' },
  { w: 'passive voice', p: 'پاسِڤ ڤويس', ar: 'المبني للمجهول', ex: 'A strawberry was eaten by the girl.', cat: 'التراكيب' },
  { w: 'past participle', p: 'پاست پارتِسيپِل', ar: 'التصريف الثالث', ex: 'build → built, write → written', cat: 'التراكيب' }
);

window.EN_MISTAKES.push(
  { title: 'ماضي بعد going to', bad: 'I am going to went.', good: 'I am going to go.', why: 'بعد going to الفعل في مصدره، مش في الماضي.', src: 'درس ٢٢' },
  { title: 'to بعد will', bad: 'I will to study tonight.', good: 'I will study tonight.', why: 'will بياخد المصدر من غير to.', src: 'درس ٢٣' },
  { title: 'ضمير فاعل بعد by', bad: 'The letter was written by he.', good: 'The letter was written by him.', why: 'بعد by بنستخدم ضمير مفعول: me, him, her, them, us.', src: 'درس ٢٥' },
  { title: 'be ناقصة في المجهول', bad: 'The room cleaned every day.', good: 'The room is cleaned every day.', why: 'المجهول = be + التصريف الثالث، وبدون be الجملة ناقصة.', src: 'درس ٢٦' },
  { title: 'مستمر مجهول من غير being', bad: 'The room is cleaning now.', good: 'The room is being cleaned now.', why: 'المضارع المستمر المجهول: is/are being + pp.', src: 'درس ٢٦' }
);

window.EN_FAQ.push(
  { q: 'إزاي أختار بين going to و will في الامتحان؟',
    a: '<p>اسأل سؤالين: القرار اتاخد <strong>قبل</strong> الكلام ولا <strong>في اللحظة</strong>؟ وفيه <strong>دليل قدامك</strong> ولا مجرد رأي؟ خطة أو دليل ← <span class="en">going to</span> (<span class="en">We’re going to get married in April.</span> · <span class="en">Look at those clouds. It’s going to rain.</span>). قرار لحظي أو عرض أو وعد أو توقع من غير دليل ← <span class="en">will</span> (<span class="en">Oh, it’s raining! I’ll take my umbrella.</span> · <span class="en">You will love it.</span>).</p>' },
  { q: 'إمتى أستخدم المبني للمجهول؟',
    a: '<p>لما اللي عمل الفعل <strong>مش معروف</strong> أو <strong>مش مهم</strong>، أو لما اللي حصل له أهم من اللي عمله: <span class="en">A lot of money was stolen in the robbery.</span> و<span class="en">This house was built in 1981.</span> ولو عايز تقول مين عمل الفعل، حطه بعد <span class="en">by</span>.</p>' }
);

window.EN_EXAM.push(
  { q: 'كمّل: <span class="en">My son ___ for us tonight.</span>', o: ['<span class="en">is going to cook</span>', '<span class="en">going to cook</span>', '<span class="en">will cooking</span>', '<span class="en">is going to cooking</span>'], a: 0, src: 'من درس ٢٢', why: 'be + going to + مصدر.' },
  { q: 'Look at those clouds! It ___ rain.', o: ['<span class="en">is going to</span>', '<span class="en">will be</span>', '<span class="en">is</span>', '<span class="en">was going to</span>'], a: 0, src: 'من درس ٢٢', why: 'دليل في الحاضر ← going to.' },
  { q: 'كمّل: <span class="en">Ronaldo ___ to bed before midnight.</span>', o: ['<span class="en">won’t go</span>', '<span class="en">won’t goes</span>', '<span class="en">doesn’t will go</span>', '<span class="en">not will go</span>'], a: 0, src: 'من درس ٢٣', why: 'won’t + مصدر.' },
  { q: '<span class="en">I’ll look after your dog while you’re away.</span> — نوع will؟', o: ['عرض', 'وعد', 'تنبؤ', 'قرار لحظي'], a: 0, src: 'من درس ٢٣', why: 'عرض مساعدة لحد.' },
  { q: 'صحّح: <span class="en">Everyone is going to be watch the World Cup.</span>', o: ['<span class="en">Everyone is going to be watching the World Cup.</span>', '<span class="en">Everyone is going to watching the World Cup.</span>', '<span class="en">Everyone will be watch the World Cup.</span>', '<span class="en">Everyone going to be watch the World Cup.</span>'], a: 0, src: 'من درس ٢٤', why: 'المستمر محتاج ing.' },
  { q: 'كمّل: <span class="en">By four o’clock, we ___ here for two hours.</span>', o: ['<span class="en">will have been waiting</span>', '<span class="en">will be waiting</span>', '<span class="en">will have wait</span>', '<span class="en">are waiting</span>'], a: 0, src: 'من درس ٢٤', why: 'مدة + by ← مستقبل تام مستمر.' },
  { q: 'حوّل للمجهول: <span class="en">He is solving the problem.</span>', o: ['<span class="en">The problem is being solved.</span>', '<span class="en">The problem is solved.</span>', '<span class="en">The problem was being solved.</span>', '<span class="en">The problem has been solved.</span>'], a: 0, src: 'من درس ٢٥', why: 'مضارع مستمر مجهول: is being + pp.' },
  { q: '<span class="en">The washing ___ by my mother every day for the last twenty years.</span>', o: ['<span class="en">has been done</span>', '<span class="en">is done</span>', '<span class="en">was doing</span>', '<span class="en">will be done</span>'], a: 0, src: 'من درس ٢٥', why: 'for the last twenty years ← مضارع تام مجهول.' },
  { q: 'كمّل: <span class="en">Cheese ___ from milk.</span>', o: ['<span class="en">is made</span>', '<span class="en">is make</span>', '<span class="en">was make</span>', '<span class="en">makes</span>'], a: 0, src: 'من درس ٢٦', why: 'حقيقة عامة ← مضارع مجهول.' },
  { q: 'كمّل: <span class="en">The room ___ at the moment.</span>', o: ['<span class="en">is being cleaned</span>', '<span class="en">is cleaned</span>', '<span class="en">has been cleaned</span>', '<span class="en">cleans</span>'], a: 0, src: 'من درس ٢٦', why: 'at the moment ← مستمر مجهول.' }
);
