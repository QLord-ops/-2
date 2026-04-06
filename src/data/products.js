// Повний каталог продукції — для сторінок категорій
export const allProducts = [
  // Металеві двері
  { id: '1', categoryId: 'metalevi-dveri', title: 'Вхідні двері підвищеної міцності', shortDescription: 'Дволистові металеві двері з утепленням та антивандальною фурнітурою.', image: '/images/metalevi-dveri/dveri-1.png', slug: 'vhidni-dveri-pidvishchenoyi-mitsnosti' },
  { id: '1a', categoryId: 'metalevi-dveri', title: 'Металеві двері з сучасним дизайном', shortDescription: 'Мінімалістичні двері з полірованого металу та скляними вставками.', image: '/images/metalevi-dveri/dveri-2.png', slug: 'metalevi-dveri-suchasnym-dyzaynom' },
  { id: '1c', categoryId: 'metalevi-dveri', title: 'Двері з патиною під класику', shortDescription: 'Бронзові двері з вороністою патиною в класичному стилі.', image: '/images/metalevi-dveri/dveri-4.png', slug: 'dveri-z-patynoyu-pid-klasyku' },
  { id: '1d', categoryId: 'metalevi-dveri', title: 'Арт-деко двері для парадного входу', shortDescription: 'Розкішні двопілкові двері з сонячним орнаментом та флейтами.', image: '/images/metalevi-dveri/dveri-5.png', slug: 'art-deko-dveri-dlya-paradnogo-vhodu' },
  { id: '1e', categoryId: 'metalevi-dveri', title: 'Вхідні двері з геометричним візерунком', shortDescription: 'Металеві двері з абстрактним орнаментом та підсвіткою.', image: '/images/metalevi-dveri/dveri-6.png', slug: 'vhidni-dveri-z-heometrychnym-vizerunkom' },
  // Ворота
  { id: '2', categoryId: 'vorota', title: 'Відсувні ворота з автоматикою', shortDescription: 'Автоматичні відсувні ворота з пультом та датчиками.', image: '/images/vorota/vorota-1.jpg', slug: 'vidsuvni-vorota-z-avtomatikoyu' },
  { id: '2a', categoryId: 'vorota', title: 'Розсувні ворота для приватного будинку', shortDescription: 'Ворота з електроприводом та пультом дистанційного керування.', image: '/images/vorota/vorota-2.jpg', slug: 'rozsuvni-vorota-dlya-pryvatnogo-budynku' },
  { id: '2b', categoryId: 'vorota', title: 'Ковані ворота з декором', shortDescription: 'Художньо-кувані ворота з елементами кованої майстерності.', image: '/images/vorota/vorota-3.jpg', slug: 'kovani-vorota-z-dekorom' },
  { id: '2c', categoryId: 'vorota', title: 'Відсувні ворота з сенсорами', shortDescription: 'Безпечні ворота з фотоелементами та зупинкою при перешкоді.', image: '/images/vorota/vorota-4.jpg', slug: 'vidsuvni-vorota-z-sensoramy' },
  { id: '2d', categoryId: 'vorota', title: 'Ворота з автоматичним приводом', shortDescription: 'Надійні автоматичні ворота для комерційних та приватних об\'єктів.', image: '/images/vorota/vorota-5.jpg', slug: 'vorota-z-avtomatychnym-pryvodom' },
  { id: '2e', categoryId: 'vorota', title: 'Металеві ворота підвищеної міцності', shortDescription: 'Профільні ворота з антикорозійним покриттям та підсиленням.', image: '/images/vorota/vorota-6.jpg', slug: 'metalevi-vorota-pidvishchenoyi-mitsnosti' },
  { id: '2f', categoryId: 'vorota', title: 'Ворота з кованими елементами', shortDescription: 'Комбіновані ворота з металевим каркасом та декоративною ковкою.', image: '/images/vorota/vorota-7.jpg', slug: 'vorota-z-kovanymy-elementamy' },
  // Решітки на вікна
  { id: '2g', categoryId: 'reshitki-na-vikna', title: 'Захисні решітки на вікна', shortDescription: 'Металеві решітки з підвищеною міцністю для захисту вікон першого поверху.', image: '/images/reshitki/reshitki-main.png', slug: 'zahysni-reshitki-na-vikna' },
  { id: '2h', categoryId: 'reshitki-na-vikna', title: 'Решітки з розсувним механізмом', shortDescription: 'Решітки з можливістю розсування для евакуації та повітряної циркуляції.', image: '/images/reshitki/reshitki-2.jpg', slug: 'reshitki-z-rozsuvnym-mehanizmom' },
  { id: '2i', categoryId: 'reshitki-na-vikna', title: 'Декоративні віконні решітки', shortDescription: 'Решітки з кованими елементами та художнім орнаментом.', image: '/images/reshitki/reshitki-3.jpg', slug: 'dekoratyvni-vikanni-reshitki' },
  { id: '2j', categoryId: 'reshitki-na-vikna', title: 'Гаражні та віконні решітки', shortDescription: 'Надійні решітки для вікон та гаражів з антикорозійним покриттям.', image: '/images/reshitki/reshitki-4.jpg', slug: 'garazhni-ta-vikanni-reshitki' },
  { id: '2k', categoryId: 'reshitki-na-vikna', title: 'Металеві решітки під замовлення', shortDescription: 'Решітки різних розмірів та конфігурацій за індивідуальним проєктом.', image: '/images/reshitki/reshitki-5.jpg', slug: 'metalevi-reshitki-pid-zamovlennya' },
  // Козирки
  { id: '4', categoryId: 'kozirki-ta-konstruktsiyi', title: 'Металеві козирки над входом', shortDescription: 'Козирки з полікарбонату та металевого каркасу.', image: '/images/kozirki/kozirki-1.jpg', slug: 'metalevi-kozirki-nad-vhodom' },
  { id: '4a', categoryId: 'kozirki-ta-konstruktsiyi', title: 'Ковані козирки з декором', shortDescription: 'Художньо-кувані козирки з елементами кованої майстерності над входом.', image: '/images/kozirki/kozirki-2.jpg', slug: 'kovani-kozirki-z-dekorom' },
  { id: '4b', categoryId: 'kozirki-ta-konstruktsiyi', title: 'Навіси з полікарбонату', shortDescription: 'Легкі та міцні навіси над терасою, парковкою або входом.', image: '/images/kozirki/kozirki-3.jpg', slug: 'navisy-z-polikarbonatu' },
  { id: '4c', categoryId: 'kozirki-ta-konstruktsiyi', title: 'Металеві конструкції та козирки', shortDescription: 'Дахові та фасадні металеві конструкції підвищеної міцності.', image: '/images/kozirki/kozirki-4.jpg', slug: 'metalevi-konstruktsiyi-ta-kozirki' },
  { id: '4d', categoryId: 'kozirki-ta-konstruktsiyi', title: 'Козирки під замовлення', shortDescription: 'Індивідуальні козирки та навіси за розмірами та дизайном клієнта.', image: '/images/kozirki/kozirki-5.jpg', slug: 'kozirki-pid-zamovlennya' },
  // Паркові навіси
  { id: '4e', categoryId: 'parkovi-navisy', title: 'Декоративні паркові навіси', shortDescription: 'Металеві навіси для паркінгу з кованими елементами та класичним дизайном.', image: '/images/parkovi-navisy/1.png', slug: 'dekoratyvni-parkovi-navisy' },
  { id: '4f', categoryId: 'parkovi-navisy', title: 'Паркові навіси з сонячними панелями', shortDescription: 'Сучасні навіси з прозорими панелями та можливістю генерації електроенергії.', image: '/images/parkovi-navisy/2.png', slug: 'parkovi-navisy-z-sonyachnymy-panelyamy' },
  { id: '4g', categoryId: 'parkovi-navisy', title: 'Масштабні сонячні навіси для паркінгу', shortDescription: 'Великі навіси з інтегрованими сонячними панелями для бізнесу та офісів.', image: '/images/parkovi-navisy/3.png', slug: 'mashtabni-sonyachni-navisy-dlya-parkingu' },
  // Металеві огорожі
  { id: '5b', categoryId: 'metalevi-ogorozhi', title: 'Балконні огорожі на багатоповерхівці', shortDescription: 'Металеві огорожі балконів з геометричним дизайном.', image: '/images/ogorozhi/ogorozhi-2.png', slug: 'balkonni-ogorozhi-na-bagatopoverhtsi' },
  { id: '5c', categoryId: 'metalevi-ogorozhi', title: 'Ковані балконні огорожі', shortDescription: 'Художньо-кувані перила з квітковими мотивами та завитками.', image: '/images/ogorozhi/ogorozhi-3.png', slug: 'kovani-balkonni-ogorozhi' },
  { id: '5d', categoryId: 'metalevi-ogorozhi', title: 'Паркові огорожі та паркани', shortDescription: 'Металеві огорожі для парків, скверів та прибудинкових територій.', image: '/images/ogorozhi/ogorozhi-4.png', slug: 'parkovi-ogorozhi-ta-parkany' },
  { id: '5e', categoryId: 'metalevi-ogorozhi', title: 'Металеві перила для сходів', shortDescription: 'Ковані балясини та поручні з геометричним та квітковим орнаментом.', image: '/images/ogorozhi/ogorozhi-5.png', slug: 'metalevi-peryla-dlya-skhodiv' },
  { id: '5f', categoryId: 'metalevi-ogorozhi', title: 'Мінімалістичні балконні огорожі', shortDescription: 'Сучасні перила з горизонтальними планками.', image: '/images/ogorozhi/ogorozhi-6.png', slug: 'minimalistychni-balkonni-ogorozhi' },
  { id: '5g', categoryId: 'metalevi-ogorozhi', title: 'Ковані ворота та огорожі', shortDescription: 'Декоративні двокрилі ворота з квітковим орнаментом.', image: '/images/ogorozhi/ogorozhi-7.png', slug: 'kovani-vorota-ta-ogorozhi' },
  // Ковані вироби
  { id: '6a', categoryId: 'kovani-virobi', title: 'Ковані шампури для грилю', shortDescription: 'Декоративні шампури з завитками та листяним орнаментом.', image: '/images/kovani/kovani-1.png', slug: 'kovani-shampury-dlya-grilyu' },
  { id: '6b', categoryId: 'kovani-virobi', title: 'Кований мангал з декором', shortDescription: 'Мангал з бічними столиками та кованими елементами виноградної лози.', image: '/images/kovani/kovani-2.png', slug: 'kovani-mangal-z-dekorom' },
  { id: '6c', categoryId: 'kovani-virobi', title: 'Ковані паркани та огорожі', shortDescription: 'Паркани з гвинтовими стійками та декоративними навершниками.', image: '/images/kovani/kovani-3.png', slug: 'kovani-parkany-ta-ogorozhi' },
  { id: '6d', categoryId: 'kovani-virobi', title: 'Ковані балконні перила', shortDescription: 'Орнаментні перила з завитками та квітковими мотивами.', image: '/images/kovani/kovani-4.png', slug: 'kovani-balkonni-peryla' },
  { id: '6e', categoryId: 'kovani-virobi', title: 'Ковані перила для сходів', shortDescription: 'Перила з листяним та квітковим орнаментом для кам\'яних сходів.', image: '/images/kovani/kovani-5.png', slug: 'kovani-peryla-dlya-skhodiv' },
  { id: '6f', categoryId: 'kovani-virobi', title: 'Кована вогняна чаша', shortDescription: 'Декоративна чаша для вогню з візерунком листя та виноградної лози.', image: '/images/kovani/kovani-6.png', slug: 'kovana-vohnyana-chasha' },
  { id: '6g', categoryId: 'kovani-virobi', title: 'Кована люстра', shortDescription: 'Декорована люстра з завитками, спіралями та листяними мотивами.', image: '/images/kovani/kovani-7.png', slug: 'kovana-lyustra' },
  { id: '6h', categoryId: 'kovani-virobi', title: 'Кована лавка для саду', shortDescription: 'Декоративна лавка з центральним мотивом та елегантними завитками.', image: '/images/kovani/kovani-8.png', slug: 'kovana-lavka-dlya-sadu' },
  { id: '6i', categoryId: 'kovani-virobi', title: 'Ковані перила для парадних сходів', shortDescription: 'Розкішні ковані балясини з листяним та квітковим орнаментом.', image: '/images/kovani/kovani-9.png', slug: 'kovani-peryla-dlya-paradnyh-skhodiv' },
  // МДФ фасади
  { id: '7a', categoryId: 'mdf-fasadi', title: 'Білі МДФ двері з панельним дизайном', shortDescription: 'Класичні панельні двері з фрезеруванням та матовим покриттям.', image: '/images/mdf/mdf-1.png', slug: 'bili-mdf-dveri-z-panelnym-dyzaynom' },
  { id: '7b', categoryId: 'mdf-fasadi', title: 'МДФ двері з дерев\'яною вставкою', shortDescription: 'Сучасні двері з панелями та вертикальною вставкою світлого дуба.', image: '/images/mdf/mdf-2.png', slug: 'mdf-dveri-z-derevyanoyu-vstavkoyu' },
  { id: '7c', categoryId: 'mdf-fasadi', title: 'МДФ двері бежеві багатопанельні', shortDescription: 'Теплі бежеві двері з 12 панелями для сучасного інтер\'єру.', image: '/images/mdf/mdf-3.png', slug: 'mdf-dveri-bezhevi-bagatopanelni' },
  { id: '7d', categoryId: 'mdf-fasadi', title: 'Темно-сірі МДФ двері з ламелями', shortDescription: 'Мінімалістичні двері з горизонтальним рельєфом та матовим покриттям.', image: '/images/mdf/mdf-4.png', slug: 'temno-siri-mdf-dveri-z-lamelyamy' },
  { id: '7e', categoryId: 'mdf-fasadi', title: 'Кремові МДФ двері з арковим панно', shortDescription: 'Класичні двері з піднятим панельним панно та декоративною обробкою.', image: '/images/mdf/mdf-5.png', slug: 'kremovi-mdf-dveri-z-arkovym-panno' },
  { id: '7f', categoryId: 'mdf-fasadi', title: 'МДФ панель з діамантовим візерунком', shortDescription: 'Сучасні фасади з геометричним візерунком діамантів для меблів та дверей.', image: '/images/mdf/mdf-6.png', slug: 'mdf-panel-z-diamantovym-vizerunkom' },
  // Металопластикові вікна
  { id: '8a', categoryId: 'metaloplastikovi-vikna', title: 'ПВХ вікна з арковим верхом', shortDescription: 'Вікна з арковим склінням та білою рамою для класичного фасаду.', image: '/images/vikna/vikna-1.png', slug: 'pvh-vikna-z-arkovym-verhom' },
  { id: '8b', categoryId: 'metaloplastikovi-vikna', title: 'Панорамні вікна та розсувні двері', shortDescription: 'Великі скляні конструкції для виходу в сад з максимальним природним освітленням.', image: '/images/vikna/vikna-2.png', slug: 'panoramni-vikna-ta-rozsuvni-dveri' },
  { id: '8c', categoryId: 'metaloplastikovi-vikna', title: 'Вікна-двері від підлоги до стелі', shortDescription: 'Трисекційні ПВХ вікна з центральною двериною для виходу на балкон.', image: '/images/vikna/vikna-3.png', slug: 'vikna-dveri-vid-pidlogi-do-steli' },
  { id: '8d', categoryId: 'metaloplastikovi-vikna', title: 'Металопластикові вікна з відкидною створкою', shortDescription: 'Сучасні вікна з відкидно-поворотним механізмом та енергозберігаючим склінням.', image: '/images/vikna/vikna-4.png', slug: 'metaloplastikovi-vikna-z-vidkynoyu-stvorkoyu' },
]

// Хіти продажу — максимум 2 на категорію для блоку «Популярні рішення»
const popularIds = ['1d', '1c', '2b', '2f', '2g', '2i', '4', '4a', '5c', '5e', '6b', '6h', '7a', '7e', '8a', '8b']
export const popularProducts = popularIds.map((id) => allProducts.find((p) => p.id === id)).filter(Boolean)
