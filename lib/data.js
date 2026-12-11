// All content on this site is demo data for a portfolio preview.
// Centers, addresses, phone numbers, hours, machines, prices and availability are invented.

export const cities = [
  { id: 'cairo', en: 'Cairo', ar: 'القاهرة' },
  { id: 'giza', en: 'Giza', ar: 'الجيزة' },
  { id: 'alexandria', en: 'Alexandria', ar: 'الإسكندرية' },
  { id: 'mansoura', en: 'Mansoura', ar: 'المنصورة' },
  { id: 'tanta', en: 'Tanta', ar: 'طنطا' },
  { id: 'assiut', en: 'Assiut', ar: 'أسيوط' },
];

export const cityName = (id, lang) => {
  const c = cities.find((x) => x.id === id);
  return c ? c[lang] : id;
};

export const services = [
  {
    slug: 'xray',
    en: 'X-ray',
    ar: 'أشعة عادية',
    group: 'routine',
    image: 'xray.jpg',
    short: {
      en: 'A quick flat picture of bones, lungs and joints. Usually the first test when something hurts.',
      ar: 'صورة سريعة للعظام والرئة والمفاصل، وعادة أول تحليل بيتطلب لما يكون فيه وجع.',
    },
    what: {
      en: 'An X-ray passes a very small amount of radiation through the body and records what it hits on the other side. Bone blocks most of it and shows up white, air lets it through and shows up black, and soft tissue lands somewhere in between. It is the fastest imaging test there is, and most X-rays take a couple of minutes from walking in to walking out.',
      ar: 'الأشعة العادية بتمرر كمية صغيرة جدًا من الإشعاع في الجسم وتسجل اللي بيوصل للناحية التانية. العظم بيحجز معظم الإشعاع فبيبان أبيض، والهوا بيعدي فبيبان أسود، والأنسجة الناعمة في النص. أسرع تصوير موجود، ومعظم الحالات بتخلص في دقيقتين من أول ما تدخل.',
    },
    reasons: [
      { en: 'A fall or a knock, to check whether a bone is broken', ar: 'وقعة أو خبطة، للتأكد إن العظم مكسور ولا لأ' },
      { en: 'A cough or chest infection that will not settle', ar: 'كحة أو التهاب في الصدر مش بيهدى' },
      { en: 'Knee, shoulder or back pain that needs a first look', ar: 'وجع في الركبة أو الكتف أو الضهر محتاج نظرة أولى' },
      { en: 'Sinus pain, or a suspected stone in the kidney or bladder', ar: 'وجع في الجيوب الأنفية، أو شك في حصوة على الكلى أو المثانة' },
    ],
    prep: [
      { en: 'No fasting and no special preparation', ar: 'مش محتاج تصوم ولا تحضر حاجة' },
      { en: 'Wear loose clothes without metal zips or buttons if you can', ar: 'لو تقدر، البس هدوم واسعة من غير سوستة أو زراير معدنية' },
      { en: 'Take off jewellery, watches, hair clips and glasses in the room', ar: 'تشيل الإكسسوار والساعة ودبابيس الشعر والنظارة جوه الغرفة' },
      { en: 'Tell the team if you are pregnant or think you might be', ar: 'قول للفريق لو حامل أو في احتمال إنك حامل' },
    ],
    expect: [
      { en: 'You stand or lie between the machine and the plate', ar: 'بتقف أو بتنام بين الجهاز واللوح' },
      { en: 'The radiographer lines you up, then steps behind a screen', ar: 'الفني بيظبط وضعك وبعدين بيقف ورا الحاجز' },
      { en: 'You hold still and hold your breath for two or three seconds', ar: 'بتثبت وبتكتم نفسك تلات ثواني' },
      { en: 'The picture is ready to read right away', ar: 'الصورة بتبقى جاهزة للقراءة على طول' },
    ],
    duration: { en: '5–10 minutes', ar: '٥–١٠ دقايق' },
    report: { en: 'Same day, usually within an hour', ar: 'نفس اليوم، غالبًا خلال ساعة' },
    price: { en: 'EGP 180–350', ar: '١٨٠–٣٥٠ جنيه' },
  },
  {
    slug: 'ultrasound',
    en: 'Ultrasound',
    ar: 'سونار',
    group: 'routine',
    image: 'ultrasound.jpg',
    short: {
      en: 'Sound waves, not radiation. A live picture of the abdomen, thyroid, kidneys and pregnancy.',
      ar: 'موجات صوت، من غير إشعاع. صورة حية للبطن والغدة الدرقية والكلى والحمل.',
    },
    what: {
      en: 'Ultrasound, or sonar, sends high-frequency sound into the body and listens for the echoes. A probe glides over the skin with gel and builds a live picture on the screen, so the doctor can look from different angles and even watch things move in real time. There is no radiation at all, which is why it is the default choice in pregnancy and safe to repeat as often as needed.',
      ar: 'السونار بيبعت موجات صوت عالية التردد جوه الجسم وبيسمع الصدى الراجع. المسبار بيتحرك على الجلد مع الجل وبيبني صورة حية على الشاشة، فالطبيب يقدر يبص من أكتر من زاوية ويتفرج على الحركة وقتها. مفيش إشعاع خالص، وعشان كده هو الاختيار الأساسي في الحمل وآمن يتكرر.',
    },
    reasons: [
      { en: 'Abdominal pain, bloating, or a check for gallstones', ar: 'وجع في البطن أو انتفاخ، أو التأكد من حصوات المرارة' },
      { en: 'Kidney, bladder or urinary problems', ar: 'مشاكل في الكلى أو المثانة أو المسالك' },
      { en: 'Thyroid swelling, or a lump in the neck or breast', ar: 'تضخم في الغدة الدرقية، أو كتلة في الرقبة أو الثدي' },
      { en: 'Pregnancy follow-up and pelvic pain', ar: 'متابعة الحمل ووجع الحوض' },
    ],
    prep: [
      { en: 'Abdomen and gallbladder: fast for 6 hours, small sips of water are fine', ar: 'البطن والمرارة: تصوم ٦ ساعات، ويجوز تشرب مية قليلة' },
      { en: 'Pelvis, kidneys or bladder: drink a litre of water an hour before and do not empty your bladder', ar: 'الحوض أو الكلى أو المثانة: اشرب لتر مية قبلها بساعة ومتدخلش الحمام' },
      { en: 'Thyroid, breast or soft tissue: no preparation at all', ar: 'الغدة أو الثدي أو الأنسجة الناعمة: مفيش أي تحضير' },
      { en: 'Bring any previous scans or reports with you', ar: 'هات معاك أي أشعة أو تقارير قديمة' },
    ],
    expect: [
      { en: 'You lie on a couch and uncover only the area being scanned', ar: 'بتنام على الكرسي وبتبان المنطقة المطلوبة بس' },
      { en: 'Warm gel goes on the skin, then the probe moves over it', ar: 'بيتحط جل دافي على الجلد والمسبار بيتحرك عليه' },
      { en: 'You may be asked to hold your breath or turn on your side', ar: 'ممكن يطلبوا منك تكتم نفسك أو تلف على جنبك' },
      { en: 'The doctor usually talks you through what they see', ar: 'الطبيب غالبًا بيشرحلك اللي شايفه وقتها' },
    ],
    duration: { en: '15–25 minutes', ar: '١٥–٢٥ دقيقة' },
    report: { en: 'Same day', ar: 'نفس اليوم' },
    price: { en: 'EGP 250–500', ar: '٢٥٠–٥٠٠ جنيه' },
  },
  {
    slug: 'ct',
    en: 'CT scan',
    ar: 'أشعة مقطعية',
    group: 'advanced',
    image: 'ct.jpg',
    short: {
      en: 'Hundreds of thin pictures taken in seconds, rebuilt into a detailed 3D view of the body.',
      ar: 'مئات الصور الرفيعة في ثواني، بتتجمع في صورة ثلاثية الأبعاد مفصلة للجسم.',
    },
    what: {
      en: 'A CT scanner circles the body with an X-ray tube and detectors, taking hundreds of cross-section pictures in a few seconds. A computer stacks them into slices you can scroll through, which makes CT the go-to test for urgent problems and for looking at bone, lung and blood vessels in fine detail. Some scans use a contrast dye, given by injection or by mouth, so certain organs show up more clearly.',
      ar: 'جهاز الأشعة المقطعية بيلف حول الجسم بأنبوب أشعة ومستقبلات، وبياخد مئات الصور المقطعية في ثواني. الكمبيوتر بيرصها طبقات تقدر تتنقل بينها، وده اللي بيخلي المقطعية الاختيار الأول في الحالات المستعجلة وفي تفاصيل العظام والرئة والأوعية. بعض الفحوصات بتحتاج صبغة (كونتراست) بالحقن أو بالفم عشان بعض الأعضاء تبان أوضح.',
    },
    reasons: [
      { en: 'A head injury, sudden severe headache, or dizziness', ar: 'إصابة في الراس أو صداع شديد مفاجئ أو دوخة' },
      { en: 'Chest pain, a suspected clot in the lung, or a persistent cough', ar: 'وجع في الصدر أو شك في جلطة في الرئة أو كحة مستمرة' },
      { en: 'Kidney or ureter stones, and severe abdominal pain', ar: 'حصوات الكلى أو الحالب، ووجع شديد في البطن' },
      { en: 'Checking a fracture that a plain X-ray cannot show clearly', ar: 'التأكد من كسر الأشعة العادية مش بتبينه بوضوح' },
    ],
    prep: [
      { en: 'Fast for 4 hours if your scan needs contrast dye', ar: 'تصوم ٤ ساعات لو الفحص محتاج صبغة' },
      { en: 'A recent kidney function test (creatinine) may be needed before contrast', ar: 'ممكن يطلبوا تحليل وظائف كلى (كرياتينين) حديث قبل الصبغة' },
      { en: 'Tell us about asthma, allergies, or a reaction to contrast before', ar: 'قول لو عندك ربو أو حساسية أو حصلتلك حساسية من صبغة قبل كده' },
      { en: 'Leave metal at home: jewellery, hairpins, bra underwires', ar: 'سيب المعدن في البيت: إكسسوار، دبابيس، أسلاك حمالة الصدر' },
      { en: 'Tell the team if you are pregnant or breastfeeding', ar: 'قول للفريق لو حامل أو بترضعي' },
    ],
    expect: [
      { en: 'You lie on a table that slides slowly into a ring-shaped scanner', ar: 'بتنام على ترابيزة بتدخل بالراحة جوه الجهاز الحلقي' },
      { en: 'If contrast is used, it goes in through a vein in your arm and you feel a warm flush', ar: 'لو فيه صبغة، بتتحقن في وريد إيدك وبتقف حرارة في جسمك' },
      { en: 'The table moves and the scanner spins around you for a few seconds', ar: 'الترابيزة بتتحرك والجهاز بيلف حواليك ثواني' },
      { en: 'You may be asked to hold your breath twice', ar: 'ممكن يطلبوا منك تكتم نفسك مرتين' },
    ],
    duration: { en: '10–20 minutes', ar: '١٠–٢٠ دقيقة' },
    report: { en: 'Within 24 hours, urgent cases the same hour', ar: 'خلال ٢٤ ساعة، والحالات العاجلة في نفس الساعة' },
    price: { en: 'EGP 900–2,600', ar: '٩٠٠–٢٦٠٠ جنيه' },
  },
  {
    slug: 'mri',
    en: 'MRI',
    ar: 'رنين مغناطيسي',
    group: 'advanced',
    image: 'mri.jpg',
    short: {
      en: 'The clearest pictures of the brain, spine, joints and soft tissue, with no radiation.',
      ar: 'أوضح صور للمخ والعمود الفقري والمفاصل والأنسجة الناعمة، من غير إشعاع.',
    },
    what: {
      en: 'An MRI uses a strong magnet and radio waves instead of X-rays. It is the best test for soft tissue: brain, spinal cord, nerves, muscles, ligaments and cartilage. Because nothing is irradiated, it can be repeated safely. The trade-off is time and stillness, a scan can take half an hour, and the machine is noisy, so you are given earplugs and a call button.',
      ar: 'الرنين المغناطيسي بيستخدم مغناطيس قوي وموجات راديو بدل الأشعة. هو أفضل فحص للأنسجة الناعمة: المخ والحبل الشوكي والأعصاب والعضلات والأربطة والغضاريف. وبما إن مفيش إشعاع، ممكن يتكرر بأمان. المقابل إنه بياخد وقت وبيحتاج إنك تثبت، ممكن نص ساعة، والجهاز بيطلع صوت عالي فبيتديك سدادات ودان وزر تنادي بيه.',
    },
    reasons: [
      { en: 'Back or neck pain with numbness, tingling or weakness', ar: 'وجع في الضهر أو الرقبة مع تنميل أو ضعف' },
      { en: 'A knee, shoulder or ankle injury that is not settling', ar: 'إصابة في الركبة أو الكتف أو الكاحل مش بتتحسن' },
      { en: 'Headaches, dizziness, fits, or a known neurological condition', ar: 'صداع أو دوخة أو تشنجات أو متابعة حالة عصبية' },
      { en: 'Looking at the liver, pelvis, or a lump in soft tissue', ar: 'فحص الكبد أو الحوض أو كتلة في الأنسجة الناعمة' },
    ],
    prep: [
      { en: 'No metal in the room: pacemaker, cochlear implant, surgical clips and some joint replacements must be declared', ar: 'مفيش معدن جوه الغرفة: منظم ضربات القلب، زرعة القوقعة، الكلبسات الجراحية وبعض المفاصل الصناعية لازم تتقال' },
      { en: 'Tell us about tattoos, metal fragments, or work with metal', ar: 'قول لو عندك وشم أو شظايا معدن أو شغلك في معدن' },
      { en: 'Fast for 4 hours if your scan needs contrast', ar: 'تصوم ٤ ساعات لو الفحص محتاج صبغة' },
      { en: 'Arrive 15 minutes early so you can fill the safety checklist calmly', ar: 'وصل قبلها ربع ساعة تملأ استمارة الأمان براحتك' },
      { en: 'Tell us if you are claustrophobic, we can talk you through it', ar: 'قول لو بتخاف من الأماكن الضيقة، هنمشي معاك خطوة بخطوة' },
    ],
    expect: [
      { en: 'You change into a gown and lock your belongings away', ar: 'بتغير لبسك وتحط حاجتك في خزانة مقفولة' },
      { en: 'You lie on a table that slides into the scanner tunnel', ar: 'بتنام على ترابيزة بتدخل جوه فتحة الجهاز' },
      { en: 'You hear rhythmic knocking for several minutes and must stay very still', ar: 'بتسمع طقطقة منتظمة كذا دقيقة ولازم تثبت خالص' },
      { en: 'The radiographer talks to you between sequences through headphones', ar: 'الفني بيكلمك بين المراحل من خلال سماعة' },
    ],
    duration: { en: '30–45 minutes', ar: '٣٠–٤٥ دقيقة' },
    report: { en: 'Within 24 hours', ar: 'خلال ٢٤ ساعة' },
    price: { en: 'EGP 1,800–4,500', ar: '١٨٠٠–٤٥٠٠ جنيه' },
  },
  {
    slug: 'mammography',
    en: 'Mammography',
    ar: 'ماموجرام',
    group: 'advanced',
    image: 'mammography.jpg',
    short: {
      en: 'A low-dose breast X-ray for routine screening and for checking a lump or pain.',
      ar: 'أشعة ثدي بجرعة منخفضة للفحص الدوري وللتحقق من كتلة أو وجع.',
    },
    what: {
      en: 'Mammography takes two X-ray pictures of each breast, one from above and one from the side, with gentle compression that spreads the tissue so small changes do not hide. It is how breast changes are found early, often before anything can be felt. A 3D version, tomosynthesis, takes thin slices and is easier to read in denser breast tissue.',
      ar: 'الماموجرام بياخد صورتين لكل ثدي، واحدة من فوق وواحدة من الجناب، بضغط خفيف بيفرد النسيج عشان التغييرات الصغيرة متختفيش. وده الطريقة اللي بيتكشف بيها التغيير بدري، غالبًا قبل ما يتحس. وفيه نسخة ثلاثية الأبعاد بتاخد شرائح رفيعة وبتتقرأ أسهل في الثدي الكثيف.',
    },
    reasons: [
      { en: 'Routine screening, usually from age 40, or earlier with a family history', ar: 'الفحص الدوري، عادة من سن 40، أو بدري لو فيه تاريخ عائلي' },
      { en: 'A lump, nipple discharge, or skin changes', ar: 'كتلة، أو إفرازات من الحلمة، أو تغير في الجلد' },
      { en: 'Breast pain that needs a look after a clinical exam', ar: 'وجع في الثدي محتاج فحص بعد الكشف' },
      { en: 'Follow-up after a previous finding', ar: 'متابعة بعد نتيجة قديمة' },
    ],
    prep: [
      { en: 'Do not use deodorant, talc, cream or perfume on the day', ar: 'متحطش مزيل عرق أو بودرة أو كريم أو برفان يوم الفحص' },
      { en: 'Book for the week after your period starts, when the breast is less tender', ar: 'احجز في الأسبوع اللي بعد الدورة، وقت ما الثدي يكون أقل حساسية' },
      { en: 'Bring previous mammograms so they can be compared', ar: 'هات ماموجرامات قديمة عشان تتم المقارنة' },
      { en: 'Tell the radiographer if you have implants or are breastfeeding', ar: 'قول للفني لو عندك زرع أو بترضعي' },
    ],
    expect: [
      { en: 'You undress to the waist and stand at the machine', ar: 'بتقلعي من فوق وبتقفي عند الجهاز' },
      { en: 'Each breast is placed on a plate and pressed for a few seconds', ar: 'كل ثدي بيتحط على لوح ويتضغط ثواني' },
      { en: 'Two pictures per breast, sometimes a third for a closer look', ar: 'صورتين لكل ثدي، وأحيانًا صورة زيادة للتأكد' },
      { en: 'The compression is uncomfortable for a moment, not painful', ar: 'الضغط مش مريح للحظة، بس مش مؤلم' },
    ],
    duration: { en: '20 minutes', ar: '٢٠ دقيقة' },
    report: { en: '24–48 hours', ar: '٢٤–٤٨ ساعة' },
    price: { en: 'EGP 450–800', ar: '٤٥٠–٨٠٠ جنيه' },
  },
  {
    slug: 'dexa',
    en: 'Bone density (DEXA)',
    ar: 'قياس كثافة العظام',
    group: 'routine',
    image: 'dexa.jpg',
    short: {
      en: 'A very low-dose scan that measures bone strength and checks for osteoporosis.',
      ar: 'فحص بجرعة منخفضة جدًا بيقيس قوة العظام ويكشف هشاشة العظام.',
    },
    what: {
      en: 'DEXA measures how much mineral is packed into your bone, usually at the lower spine and the hip. The result is a T-score: it compares you with a healthy young adult. A score between -1 and -2.5 means bone thinning, below -2.5 means osteoporosis. It is the standard test for deciding whether treatment is needed, and for checking that treatment is working.',
      ar: 'فحص كثافة العظام بيقيس كمية المعادن في العظم، عادة في أسفل العمود الفقري والحوض. النتيجة بتطلع في صورة T-score بتقارنك بشخص شاب سليم. من -1 لـ -2.5 معناها نقص في كثافة العظم، وأقل من -2.5 معناها هشاشة. ده الفحص المعياري لتحديد لو محتاج علاج، وللمتابعة إن العلاج بيجيب نتيجة.',
    },
    reasons: [
      { en: 'Women after menopause, and men over 65', ar: 'الستات بعد سن اليأس، والرجالة فوق 65' },
      { en: 'Long courses of steroid tablets', ar: 'استخدام طويل لكورتيزون أقراص' },
      { en: 'A fracture from a minor fall', ar: 'كسر من وقعة بسيطة' },
      { en: 'Thyroid, parathyroid or kidney conditions that affect bone', ar: 'مشاكل الغدة الدرقية أو الجار درقية أو الكلى اللي بتأثر على العظم' },
    ],
    prep: [
      { en: 'No calcium or vitamin D supplements for 24 hours before', ar: 'متبلعش مكملات كالسيوم أو فيتامين د قبلها بـ24 ساعة' },
      { en: 'No contrast study such as a barium meal in the previous week', ar: 'متعملش فحص بصبغة زي الباريوم في الأسبوع اللي قبله' },
      { en: 'Wear clothes without metal zips or buttons', ar: 'البس هدوم من غير سوستة أو زراير معدنية' },
      { en: 'Tell the team if you are pregnant, or had a hip replacement', ar: 'قول للفريق لو حامل، أو عندك مفصل حوض صناعي' },
    ],
    expect: [
      { en: 'You lie fully clothed on a padded table', ar: 'بتنام على ترابيزة مبططة وانت لابس' },
      { en: 'The arm of the scanner passes over you without touching', ar: 'ذراع الجهاز بيعدي فوقك من غير ما يلمسك' },
      { en: 'You hold still for a few minutes while two areas are measured', ar: 'بتثبت كام دقيقة وأثناءها بيتقاس منطقتين' },
      { en: 'You can eat and drive normally straight afterwards', ar: 'تقدر تاكل وتسوق عادي بعدها على طول' },
    ],
    duration: { en: '15 minutes', ar: '١٥ دقيقة' },
    report: { en: 'Within 24 hours', ar: 'خلال ٢٤ ساعة' },
    price: { en: 'EGP 350–600', ar: '٣٥٠–٦٠٠ جنيه' },
  },
  {
    slug: 'doppler',
    en: 'Doppler ultrasound',
    ar: 'دوبلر',
    group: 'advanced',
    image: 'doppler.jpg',
    short: {
      en: 'An ultrasound that shows how blood moves, for clots, varicose veins and circulation.',
      ar: 'سونار بيوضح حركة الدم، للجلطات والدوالي ومشاكل الدورة الدموية.',
    },
    what: {
      en: 'Doppler adds a colour overlay to ultrasound that shows the direction and speed of blood in arteries and veins. It is the first test for a suspected clot in the leg, for varicose veins, and for narrowing in the neck arteries that supply the brain. It also checks blood flow to the feet in diabetes, and whether a dialysis fistula is working.',
      ar: 'الدوبلر بيضيف طبقة ألوان على السونار بتوضح اتجاه وسرعة الدم في الشرايين والأوردة. هو أول فحص عند الشك في جلطة في الرجل، وفي الدوالي، وفي ضيق شرايين الرقبة اللي بتغذي المخ. وكمان بيقيس وصول الدم للقدمين في مرض السكر، وبيتأكد إن الفستولا بتاعة الغسيل شغالة.',
    },
    reasons: [
      { en: 'One leg swollen, warm or painful, to rule out a clot', ar: 'رجل وارمة أو سخنة أو بتوجع، لاستبعاد الجلطة' },
      { en: 'Varicose veins, or skin changes around the ankle', ar: 'دوالي، أو تغيرات جلدية حوالين الكعب' },
      { en: 'Dizziness or a mini-stroke, to check the neck arteries', ar: 'دوخة أو جلطة صغيرة عابرة، لفحص شرايين الرقبة' },
      { en: 'Diabetes with cold feet, or a dialysis fistula check', ar: 'سكر مع برودة في القدمين، أو متابعة فستولا الغسيل' },
    ],
    prep: [
      { en: 'Leg or neck scan: no preparation, wear loose clothing', ar: 'فحص الرجل أو الرقبة: مفيش تحضير، البس حاجة واسعة' },
      { en: 'Abdominal or kidney vessels: fast for 6 hours', ar: 'أوعية البطن أو الكلى: تصوم ٦ ساعات' },
      { en: 'Do not smoke for 2 hours before the scan', ar: 'متدخنش قبل الفحص بساعتين' },
      { en: 'Arrive 10 minutes early and sit down, so your circulation settles', ar: 'وصل قبلها ١٠ دقايق واقعد، عشان الدورة تستقر' },
    ],
    expect: [
      { en: 'You lie down and the area is exposed with a sheet over you', ar: 'بتنام والمنطقة بتتكشف وبتحط ملاءة فوقك' },
      { en: 'Gel and the probe move along the vessel being checked', ar: 'الجل والمسبار بيتحركوا على الوعي اللي بيتم فحصه' },
      { en: 'You hear the pulse on the machine as the blood flow is recorded', ar: 'بتسمع النبض على الجهاز وهم بيسجلوا الدم' },
      { en: 'The doctor may ask you to squeeze your foot or hold your breath', ar: 'ممكن يطلبوا منك تضغط رجلك أو تكتم نفسك' },
    ],
    duration: { en: '30 minutes', ar: '٣٠ دقيقة' },
    report: { en: 'Same day', ar: 'نفس اليوم' },
    price: { en: 'EGP 400–900', ar: '٤٠٠–٩٠٠ جنيه' },
  },
];

export const serviceBySlug = (slug) => services.find((s) => s.slug === slug);

const week = (open, close) => ({ open, close });
const closed = null;

export const centers = [
  {
    slug: 'nasr-city',
    name: { en: "Shu'a Nasr City", ar: 'شعاع مدينة نصر' },
    city: 'cairo',
    area: { en: 'Nasr City', ar: 'مدينة نصر' },
    address: { en: '18 Mostafa El-Nahhas Street, Nasr City, Cairo', ar: '18 شارع مصطفى النحاس، مدينة نصر، القاهرة' },
    phone: '0100 000 00 01',
    image: 'exterior.jpg',
    intro: {
      en: 'Our largest branch, on the ground floor with a step-free entrance and parking at the door. MRI, CT and ultrasound run side by side, so a whole work-up can usually be done in one visit.',
      ar: 'أكبر فرع عندنا، في الدور الأرضي بمدخل بدون درج وباركنج على الباب. الرنين والمقطعية والسونار جنب بعض، فمعظم الفحوصات بتخلص في زيارة واحدة.',
    },
    services: ['mri', 'ct', 'xray', 'ultrasound', 'doppler'],
    machines: [
      { en: '1.5T MRI, wide-bore', ar: 'رنين 1.5 تسلا بفتحة واسعة' },
      { en: '64-slice CT with cardiac package', ar: 'مقطعية 64 شريحة بباكدج للقلب' },
      { en: 'Digital X-ray, two rooms', ar: 'أشعة رقمية، غرفتين' },
      { en: '4D ultrasound, 3 probes', ar: 'سونار رباعي الأبعاد بـ3 مسبارات' },
      { en: 'Colour Doppler, vascular set', ar: 'دوبلر ملون بأطقم أوعية' },
    ],
    hours: [week('09:00', '21:00'), week('09:00', '21:00'), week('09:00', '21:00'), week('09:00', '21:00'), week('09:00', '21:00'), week('13:00', '21:00'), week('09:00', '21:00')],
  },
  {
    slug: 'maadi',
    name: { en: "Shu'a Maadi", ar: 'شعاع المعادي' },
    city: 'cairo',
    area: { en: 'Maadi', ar: 'المعادي' },
    address: { en: '7 Road 231, Degla, Maadi, Cairo', ar: '7 شارع 231، دجلة، المعادي، القاهرة' },
    phone: '0100 000 00 02',
    image: 'lounge.jpg',
    intro: {
      en: 'A quiet, small branch built around women’s imaging and bone health, with a separate waiting room and a female radiographer on every shift.',
      ar: 'فرع صغير وهادي متخصص في تصوير الستات وصحة العظام، بصالة انتظار منفصلة وفنية أشعة موجودة في كل شيفت.',
    },
    services: ['mammography', 'dexa', 'ultrasound', 'xray', 'ct'],
    machines: [
      { en: 'Digital mammography with tomosynthesis', ar: 'ماموجرام رقمي بتصوير ثلاثي الأبعاد' },
      { en: 'DEXA, fan-beam, spine and hip', ar: 'قياس كثافة عظام، عمود فقري وحوض' },
      { en: '128-slice CT', ar: 'مقطعية 128 شريحة' },
      { en: 'Digital X-ray', ar: 'أشعة رقمية' },
      { en: 'Ultrasound with breast probe', ar: 'سونار بمسبار ثدي' },
    ],
    hours: [week('10:00', '20:00'), week('10:00', '20:00'), week('10:00', '20:00'), week('10:00', '20:00'), week('10:00', '20:00'), closed, week('10:00', '20:00')],
  },
  {
    slug: 'new-cairo',
    name: { en: "Shu'a New Cairo", ar: 'شعاع التجمع الخامس' },
    city: 'cairo',
    area: { en: 'Fifth Settlement', ar: 'التجمع الخامس' },
    address: { en: 'Building 42, 90th Street North, Fifth Settlement, New Cairo', ar: 'مبنى 42، التسعين الشمالي، التجمع الخامس، القاهرة الجديدة' },
    phone: '0100 000 00 03',
    image: 'corridor.jpg',
    intro: {
      en: 'Full imaging under one roof, including MRI, mammography and DEXA, with evening slots until 10pm for people coming after work.',
      ar: 'كل أنواع التصوير تحت سقف واحد، بما فيها الرنين والماموجرام وكثافة العظام، بمواعيد مسائية لحد 10 بالليل للي جاي بعد الشغل.',
    },
    services: ['mri', 'ct', 'mammography', 'dexa', 'ultrasound', 'xray', 'doppler'],
    machines: [
      { en: '3T MRI', ar: 'رنين 3 تسلا' },
      { en: '128-slice CT with low-dose chest protocol', ar: 'مقطعية 128 شريحة ببروتوكول صدر بجرعة منخفضة' },
      { en: 'Digital mammography with tomosynthesis', ar: 'ماموجرام رقمي ثلاثي الأبعاد' },
      { en: 'DEXA, spine and hip', ar: 'قياس كثافة عظام للعمود والحوض' },
      { en: 'Ultrasound, 4 rooms', ar: 'سونار، 4 غرف' },
      { en: 'Digital X-ray with fluoroscopy', ar: 'أشعة رقمية بالفلوروسكوبي' },
    ],
    hours: [week('09:00', '22:00'), week('09:00', '22:00'), week('09:00', '22:00'), week('09:00', '22:00'), week('09:00', '22:00'), week('14:00', '22:00'), week('09:00', '22:00')],
  },
  {
    slug: 'mohandessin',
    name: { en: "Shu'a Mohandessin", ar: 'شعاع المهندسين' },
    city: 'giza',
    area: { en: 'Mohandessin', ar: 'المهندسين' },
    address: { en: '31 Gameat El-Dowal El-Arabia Street, Mohandessin, Giza', ar: '31 شارع جامعة الدول العربية، المهندسين، الجيزة' },
    phone: '0100 000 00 04',
    image: 'family.jpg',
    intro: {
      en: 'Two minutes from the Gameat El-Dowal corridor, open late, with a fast track for urgent CT requests sent by a doctor.',
      ar: 'على دقيقتين من محور جامعة الدول، بيفضل فاتح لوقت متأخر، وفيه مسار سريع لطلبات المقطعية العاجلة اللي بيبعتها الدكتور.',
    },
    services: ['ct', 'xray', 'ultrasound', 'doppler', 'mammography'],
    machines: [
      { en: '64-slice CT', ar: 'مقطعية 64 شريحة' },
      { en: 'Digital X-ray', ar: 'أشعة رقمية' },
      { en: 'Ultrasound, 3 rooms', ar: 'سونار، 3 غرف' },
      { en: 'Colour Doppler', ar: 'دوبلر ملون' },
      { en: 'Digital mammography', ar: 'ماموجرام رقمي' },
    ],
    hours: [week('09:00', '23:00'), week('09:00', '23:00'), week('09:00', '23:00'), week('09:00', '23:00'), week('09:00', '23:00'), week('12:00', '23:00'), week('09:00', '23:00')],
  },
  {
    slug: 'october',
    name: { en: "Shu'a 6th of October", ar: 'شعاع 6 أكتوبر' },
    city: 'giza',
    area: { en: '6th of October', ar: '6 أكتوبر' },
    address: { en: 'Central Axis, next to the district office, 6th of October City, Giza', ar: 'المحور المركزي، جنب مكتب الحي، مدينة 6 أكتوبر، الجيزة' },
    phone: '0100 000 00 05',
    image: 'lounge.jpg',
    intro: {
      en: 'A drive-in branch with free parking, built for families in the west of Giza, with MRI and CT on the same corridor.',
      ar: 'فرع بالباركنج المجاني، معمول لعائلات غرب الجيزة، والرنين والمقطعية في نفس الممر.',
    },
    services: ['mri', 'ct', 'xray', 'ultrasound'],
    machines: [
      { en: '1.5T MRI', ar: 'رنين 1.5 تسلا' },
      { en: '16-slice CT', ar: 'مقطعية 16 شريحة' },
      { en: 'Digital X-ray', ar: 'أشعة رقمية' },
      { en: 'Ultrasound, 2 rooms', ar: 'سونار، غرفتين' },
    ],
    hours: [week('10:00', '20:00'), week('10:00', '20:00'), week('10:00', '20:00'), week('10:00', '20:00'), week('10:00', '20:00'), closed, week('10:00', '20:00')],
  },
  {
    slug: 'smouha',
    name: { en: "Shu'a Smouha", ar: 'شعاع سموحة' },
    city: 'alexandria',
    area: { en: 'Smouha', ar: 'سموحة' },
    address: { en: '9 Victor Emanuel Square, Smouha, Alexandria', ar: '9 ميدان فيكتور عمانويل، سموحة، الإسكندرية' },
    phone: '0100 000 00 06',
    image: 'exterior.jpg',
    intro: {
      en: 'Our Alexandria branch, with the only 3T MRI on this side of the city in our network and a dedicated breast imaging suite.',
      ar: 'فرع الإسكندرية، وفيه الرنين 3 تسلا الوحيد في الشبكة في الناحية دي من المدينة، وجناح مخصص لتصوير الثدي.',
    },
    services: ['mri', 'ct', 'mammography', 'dexa', 'ultrasound', 'xray'],
    machines: [
      { en: '3T MRI', ar: 'رنين 3 تسلا' },
      { en: '64-slice CT', ar: 'مقطعية 64 شريحة' },
      { en: 'Digital mammography with tomosynthesis', ar: 'ماموجرام رقمي ثلاثي الأبعاد' },
      { en: 'DEXA', ar: 'قياس كثافة عظام' },
      { en: 'Ultrasound, 3 rooms', ar: 'سونار، 3 غرف' },
    ],
    hours: [week('09:00', '21:00'), week('09:00', '21:00'), week('09:00', '21:00'), week('09:00', '21:00'), week('09:00', '21:00'), week('13:00', '21:00'), week('09:00', '21:00')],
  },
  {
    slug: 'mansoura',
    name: { en: "Shu'a Mansoura", ar: 'شعاع المنصورة' },
    city: 'mansoura',
    area: { en: 'Mansoura', ar: 'المنصورة' },
    address: { en: 'El-Gomhoria Street, in front of the university gate, Mansoura', ar: 'شارع الجمهورية، أمام بوابة الجامعة، المنصورة' },
    phone: '0100 000 00 07',
    image: 'corridor.jpg',
    intro: {
      en: 'Close to the university hospital, so reports can go straight to your treating doctor the same day.',
      ar: 'قريب من المستشفى الجامعي، فالتقارير بتوصل للدكتور المعالج في نفس اليوم.',
    },
    services: ['ct', 'xray', 'ultrasound', 'doppler'],
    machines: [
      { en: '64-slice CT', ar: 'مقطعية 64 شريحة' },
      { en: 'Digital X-ray', ar: 'أشعة رقمية' },
      { en: 'Ultrasound, 2 rooms', ar: 'سونار، غرفتين' },
      { en: 'Colour Doppler', ar: 'دوبلر ملون' },
    ],
    hours: [week('09:00', '20:00'), week('09:00', '20:00'), week('09:00', '20:00'), week('09:00', '20:00'), week('09:00', '20:00'), closed, week('09:00', '20:00')],
  },
  {
    slug: 'tanta',
    name: { en: "Shu'a Tanta", ar: 'شعاع طنطا' },
    city: 'tanta',
    area: { en: 'Tanta', ar: 'طنطا' },
    address: { en: 'El-Bahr Street, Tanta, Gharbia', ar: 'شارع البحر، طنطا، الغربية' },
    phone: '0100 000 00 08',
    image: 'family.jpg',
    intro: {
      en: 'A compact branch for plain X-ray, ultrasound and CT, with walk-in slots most mornings.',
      ar: 'فرع صغير للأشعة العادية والسونار والمقطعية، وفيه مواعيد بدون حجز في معظم الصباحات.',
    },
    services: ['xray', 'ultrasound', 'ct', 'dexa'],
    machines: [
      { en: '16-slice CT', ar: 'مقطعية 16 شريحة' },
      { en: 'Digital X-ray', ar: 'أشعة رقمية' },
      { en: 'Ultrasound, 2 rooms', ar: 'سونار، غرفتين' },
      { en: 'DEXA, spine', ar: 'قياس كثافة عظام للعمود' },
    ],
    hours: [week('09:00', '19:00'), week('09:00', '19:00'), week('09:00', '19:00'), week('09:00', '19:00'), week('09:00', '19:00'), closed, week('09:00', '19:00')],
  },
  {
    slug: 'assiut',
    name: { en: "Shu'a Assiut", ar: 'شعاع أسيوط' },
    city: 'assiut',
    area: { en: 'Assiut', ar: 'أسيوط' },
    address: { en: 'El-Geish Street, Assiut', ar: 'شارع الجيش، أسيوط' },
    phone: '0100 000 00 09',
    image: 'lounge.jpg',
    intro: {
      en: 'Our Upper Egypt branch, with MRI, CT and ultrasound, and a weekly paediatric imaging clinic.',
      ar: 'فرع الصعيد، وفيه رنين ومقطعية وسونار، وعيادة أسبوعية لتصوير الأطفال.',
    },
    services: ['mri', 'ct', 'xray', 'ultrasound'],
    machines: [
      { en: '1.5T MRI', ar: 'رنين 1.5 تسلا' },
      { en: '16-slice CT', ar: 'مقطعية 16 شريحة' },
      { en: 'Digital X-ray', ar: 'أشعة رقمية' },
      { en: 'Ultrasound, 2 rooms', ar: 'سونار، غرفتين' },
    ],
    hours: [week('09:00', '20:00'), week('09:00', '20:00'), week('09:00', '20:00'), week('09:00', '20:00'), week('09:00', '20:00'), week('14:00', '20:00'), week('09:00', '20:00')],
  },
];

export const centerBySlug = (slug) => centers.find((c) => c.slug === slug);

export const centersForService = (slug) => centers.filter((c) => c.services.includes(slug));

export const faqs = [
  {
    q: { en: 'Do I need a referral to book?', ar: 'محتاج تحويل من دكتور عشان أحجز؟' },
    a: {
      en: 'No. You can book any scan yourself. If you have a referral, bring it: it tells us what your doctor is looking for, and we can tailor the scan to answer that question.',
      ar: 'لأ. تقدر تحجز أي فحص بنفسك. ولو معاك تحويل هاته: بيقولنا الدكتور بيدور على إيه، ونقدر نظبط الفحص عشان يجاوب على السؤال ده.',
    },
  },
  {
    q: { en: 'Is the radiation from a CT scan dangerous?', ar: 'الإشعاع في المقطعية خطر؟' },
    a: {
      en: 'A CT uses more radiation than a plain X-ray, which is why we only suggest one when the answer will change what happens next. Every request is reviewed by a radiologist first, and low-dose protocols are used wherever they give the same information.',
      ar: 'المقطعية بتستخدم إشعاع أكتر من الأشعة العادية، وعشان كده بنرشحها لما النتيجة تفرق في القرار اللي بعده. كل طلب بيتراجع من استشاري أشعة الأول، وبنستخدم بروتوكولات الجرعة المنخفضة كل ما تدّي نفس المعلومة.',
    },
  },
  {
    q: { en: 'How soon do I get my report?', ar: 'التقرير بييجي إمتى؟' },
    a: {
      en: 'Plain X-ray and ultrasound reports are usually ready the same day. CT and MRI within 24 hours, and urgent cases are phoned through to your doctor the same hour.',
      ar: 'تقارير الأشعة العادية والسونار بتخلص في نفس اليوم. المقطعية والرنين خلال 24 ساعة، والحالات العاجلة بنكلم الدكتور بتاعك في نفس الساعة.',
    },
  },
  {
    q: { en: 'Can I bring someone with me?', ar: 'ينفع أجيب حد معايا؟' },
    a: {
      en: 'Yes, one person can come in with you to the waiting area. They cannot enter the scan room during MRI or CT, and children cannot wait alone, so plan for that.',
      ar: 'أيوه، شخص واحد يقدر يدخل معاك لصالة الانتظار. مش هينفع يدخل غرفة الفحص في الرنين أو المقطعية، والأطفال مش ينفع يستنوا لوحدهم، فخد ده في حسابك.',
    },
  },
  {
    q: { en: 'What if I am claustrophobic?', ar: 'لو بخاف من الأماكن الضيقة؟' },
    a: {
      en: 'Tell us when you book. We book the widest MRI bore, give you the longest appointment, and talk you through every step. If you still cannot manage it, we will stop and discuss another test with your doctor.',
      ar: 'قولنا وقت الحجز. بنحجزلك أوسع فتحة رنين، وبناخد أطول موعد، وبنمشي معاك خطوة بخطوة. ولو مش قادر تكمل، بنوقف ونناقش مع دكتورك فحص تاني.',
    },
  },
];

export const stats = [
  { value: 9, suffix: '', label: { en: 'imaging centers', ar: 'مراكز تصوير' } },
  { value: 7, suffix: '', label: { en: 'imaging types', ar: 'نوع تصوير' } },
  { value: 48000, suffix: '+', label: { en: 'scans a year', ar: 'فحص في السنة' } },
  { value: 4, suffix: 'h', label: { en: 'average report time', ar: 'متوسط وقت التقرير' } },
];
