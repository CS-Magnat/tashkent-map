/* Языки сайта: ru (исходный), uz, en. Страница пишется по-русски, здесь текст заменяется на экране.
   Строка словаря: русский|узбекский|английский. {n} — число, {m} — сумма «13,4 млн», {d} — дата ДД.ММ.ГГГГ, {} — любой текст, его тоже переводим.
   Нет перевода → остаётся русский. Новый текст на странице → добавь строку сюда. */
(() => {
const DICT = String.raw`
Новостройки Ташкента и области|Toshkent va viloyat yangi uylari|New homes in Tashkent and region
Карта новостроек Ташкента|Toshkent yangi uylari xaritasi|Map of new homes in Tashkent
Сбросить|Tozalash|Reset
Сбросить фильтры|Filtrlarni tozalash|Reset filters
Сбросить фильтры, включено: {n}|Filtrlarni tozalash, yoqilgan: {n}|Reset filters, active: {n}
Обновлено {d}, курс {n} сум за 1 $|Yangilandi {d}, kurs: 1 $ = {n} so‘m|Updated {d}, rate {n} UZS per $1
Фильтры|Filtrlar|Filters
Язык|Til|Language
Название, застройщик или район|Nomi, quruvchi yoki tuman|Name, developer or district
Цена квартиры, не менее $|Xonadon narxi, kamida $|Flat price, min $
Цена квартиры, до $|Xonadon narxi, ko‘pi bilan $|Flat price, max $
Цена за м², не менее $|1 m² narxi, kamida $|Price per m², min $
Цена за м², до $|1 m² narxi, ko‘pi bilan $|Price per m², max $
Какой цене верить|Qaysi narx olinsin|Which price to use
Цена застройщика|Quruvchi narxi|Developer’s price
Расчётная цена|Hisoblangan narx|Estimated price
Показывать без цены|Narxsizlarini ham ko‘rsatish|Show homes without a price
Комнаты|Xonalar|Rooms
Статус|Holati|Status
Продажи|Sotuv|Sales
Условия|Shartlar|Terms
Порядок|Tartib|Sort order
Ещё фильтры: сдача, метро, рассрочка, избранное|Yana filtrlar: topshirish, metro, bo‘lib to‘lash, tanlanganlar|More filters: completion, metro, instalments, favourites
Ещё фильтры: включено {n}|Yana filtrlar: {n} ta yoqilgan|More filters: {n} active
Сдача не позже|Topshirish muddati, gacha|Completed by
любая|farqi yo‘q|any
Пешком до метро|Metrogacha piyoda|Walk to metro
не важно|farqi yo‘q|any
до {n} км|{n} km gacha|up to {n} km
Сначала свежие|Avval yangilari|Newest first
Дешевле за м²|1 m² arzonrog‘i|Cheapest per m²
Дешевле квартира|Xonadon arzonrog‘i|Cheapest flat
Скорее сдача|Tezroq topshiriladigani|Earliest completion
Ближе к метро|Metroga yaqinrog‘i|Closest to metro
Сравнить|Taqqoslash|Compare
Сравнение|Taqqoslash|Comparison
Закрыть|Yopish|Close
Цены из открытых источников, ссылка есть в карточке. Проверяйте условия у застройщика.|Narxlar ochiq manbalardan olingan, havolasi uy sahifasida. Shartlarni quruvchidan aniqlang.|Prices come from public sources linked on each home’s page. Check the terms with the developer.
Часть условий, новости и отзывы — на русском, как в источниках.|Shartlarning bir qismi, yangiliklar va sharhlar manbadagidek rus tilida.|Some terms, news and reviews are in Russian, as in the sources.
Приблизить|Yaqinlashtirish|Zoom in
Отдалить|Uzoqlashtirish|Zoom out
Стройки и новые места|Qurilishlar va yangi joylar|Construction and new places
Границы районов|Tuman chegaralari|District borders
Границы: ©|Chegaralar: ©|Borders: ©
приблизительно|taxminiy|approximate
Показать Яндекс карту?|Yandex xaritasi ko‘rsatilsinmi?|Show the Yandex map?
Карту загружает Яндекс. Он получит ваш IP-адрес, данные об устройстве и, если вы разрешите, местоположение.|Xaritani Yandex yuklaydi. U IP-manzilingizni, qurilma ma’lumotlarini va ruxsat bersangiz, joylashuvingizni oladi.|The map is loaded by Yandex. It will receive your IP address, device data and, if you allow it, your location.
Условия Яндекс Карт|Yandex Xaritalar shartlari|Yandex Maps terms
политика конфиденциальности|maxfiylik siyosati|privacy policy
Список и фильтры работают и без карты.|Ro‘yxat va filtrlar xaritasiz ham ishlaydi.|The list and filters work without the map too.
Согласен, показать карту|Roziman, xaritani ko‘rsatish|I agree, show the map
Карта ещё не подключена|Xarita hali ulanmagan|The map is not connected yet
Владельцу сайта нужно вписать ключ Яндекса в файл config.js. Список и фильтры уже работают.|Sayt egasi config.js fayliga Yandex kalitini yozishi kerak. Ro‘yxat va filtrlar ishlayapti.|The site owner needs to add a Yandex key to config.js. The list and filters already work.
Загружаю карту…|Xarita yuklanmoqda…|Loading the map…
Карта не загрузилась|Xarita yuklanmadi|The map did not load
Яндекс не принял ключ или нет связи. Новый ключ начинает работать через 15 минут. Список и фильтры работают.|Yandex kalitni qabul qilmadi yoki aloqa yo‘q. Yangi kalit 15 daqiqadan keyin ishlaydi. Ro‘yxat va filtrlar ishlayapti.|Yandex rejected the key or there is no connection. A new key starts working in 15 minutes. The list and filters work.
Данные не загрузились. Обновите страницу.|Ma’lumotlar yuklanmadi. Sahifani yangilang.|The data did not load. Refresh the page.
Фото|Surat|Photo
Студия|Studiya|Studio
студия|studiya|studio
{n} комн.|{n} xona|{n}-room
студия — {n} комн.|studiya — {n} xona|studio to {n} rooms
Связанная компания {}|Bog‘liq kompaniya: {}|Related company: {}
Заказчик {l}|Buyurtmachi: {l}|Client: {l}
Наманган|Namangan|Namangan
Ургут|Urgut|Urgut
Фергана|Farg‘ona|Fergana
Андижан|Andijon|Andijan
Джизак|Jizzax|Jizzakh
Гулистан|Guliston|Gulistan
Термез|Termiz|Termez
Карши|Qarshi|Karshi
Коканд|Qo‘qon|Kokand
Самарканд|Samarqand|Samarkand
Бухара|Buxoro|Bukhara
Навои|Navoiy|Navoi
Ташкентская обл.|Toshkent viloyati|Tashkent region
Застройщик показал стройку журналистам и блогерам|Quruvchi qurilishni jurnalist va blogerlarga ko‘rsatdi|The developer showed the site to journalists and bloggers
Продаются готовые квартиры с ремонтом, кадастр оформлен|Ta’mirlangan tayyor xonadonlar sotuvda, kadastr rasmiylashtirilgan|Finished flats with fit-out are on sale, cadastre is registered
Застройщик вручил ключи владельцам части квартир|Quruvchi xonadonlarning bir qismi egalariga kalit topshirdi|The developer handed keys to some flat owners
Официальный старт продаж|Sotuv rasman boshlandi|Official sales launch
Началась предпродажа второй очереди|Ikkinchi navbatning oldindan sotuvi boshlandi|Presale of the second phase has started
В реестре ещё не сдана, в каталоге — сдана (дата — когда заметили)|Reyestrda hali topshirilmagan, katalogda — topshirilgan (sana — biz payqagan kun)|Not yet completed in the register, completed in the catalogue (date is when we noticed)
Строится|Qurilmoqda|Under construction
В проекте|Loyihada|Planned
Сдан|Topshirilgan|Completed
Сдано|Topshirilgan|Completed
Стоит|To‘xtagan|Stalled
Приостановлена|To‘xtatilgan|Suspended
Заморожена|Muzlatilgan|Frozen
строится|qurilmoqda|under construction
в проекте|loyihada|planned
сдан|topshirilgan|completed
приостановлена|to‘xtatilgan|suspended
заморожена|muzlatilgan|frozen
часть сдана|bir qismi topshirilgan|partly completed
часть сдана {n}|bir qismi topshirilgan, {n}|partly completed {n}
сдан {n}|topshirilgan, {n}|completed {n}
строится {n}|qurilmoqda: {n}|under construction {n}
сдано {n}|topshirilgan: {n}|completed {n}
остановлено {n}|to‘xtatilgan: {n}|stopped {n}
заморожено {n}|muzlatilgan: {n}|frozen {n}
в проекте {n}|loyihada: {n}|planned {n}
стоит {n}|to‘xtagan: {n}|stalled {n}
квартир в стройке {n}|qurilayotgan xonadonlar: {n}|flats being built {n}
Строится ({n})|Qurilmoqda ({n})|Under construction ({n})
В проекте ({n})|Loyihada ({n})|Planned ({n})
Сдано ({n})|Topshirilgan ({n})|Completed ({n})
Стоит ({n})|To‘xtagan ({n})|Stalled ({n})
Предпродажа и старт|Oldindan sotuv va start|Presale and launch
Рассрочка|Bo‘lib to‘lash|Instalments
Ипотека|Ipoteka|Mortgage
ипотека|ipoteka|mortgage
Есть цена|Narxi bor|Has a price
Без рисков|Xavfsizlari|No red flags
★ Избранное|★ Tanlanganlar|★ Favourites
Распроданные и старые|Sotilgan va eskilari|Sold out and old
Застройщик не указан|Quruvchi ko‘rsatilmagan|Developer not stated
не указан|ko‘rsatilmagan|not stated
Застройщик: {}|Quruvchi: {}|Developer: {}
Дирекция «Новый Ташкент»|«Yangi Toshkent» direksiyasi|New Tashkent Directorate
старт продаж ждали {}|sotuv {} da kutilgandi|sales were expected {}
скоро старт продаж|sotuv tez orada|sales starting soon
скоро старт продаж: {}|sotuv tez orada: {}|sales starting soon: {}
предпродажа до {d}|oldindan sotuv {d} gacha|presale until {d}
предпродажа с {}|oldindan sotuv {} dan|presale since {}
старт продаж {}|sotuv boshlandi: {}|sales launched {}
дешевле района на {n}%|tumandan {n}% arzon|{n}% below district
дороже района на {n}%|tumandan {n}% qimmat|{n}% above district
есть скидка|chegirma bor|discount
акция|aksiya|special offer
стройка стоит|qurilish to‘xtagan|construction stalled
срок сдачи прошёл|topshirish muddati o‘tgan|completion date passed
срок прошёл|muddati o‘tgan|date passed
есть статья об уголовном деле|jinoyat ishi haqida maqola bor|article about a criminal case
помечен как проданный|sotilgan deb belgilangan|marked as sold
Застройщик|Quruvchi|Developer
Наш расчёт|Bizning hisob|Our estimate
За 1 м²|1 m² uchun|Per 1 m²
За м²|1 m² uchun|Per m²
За {n} м²|{n} m² uchun|For {n} m²
Квартира|Xonadon|Flat
старая|eski|old
в списке от {n} $|ro‘yxatda {n} $ dan|listed from {n} $
от {n} $|{n} $ dan|from {n} $
≈ от {n} $|≈ {n} $ dan|≈ from {n} $
от {n} $/м²|{n} $/m² dan|from {n} $/m²
≈ от {n} $/м²|≈ {n} $/m² dan|≈ from {n} $/m²
≈ от {n} $/м² (Yangi Uylar)|≈ {n} $/m² dan (Yangi Uylar)|≈ from {n} $/m² (Yangi Uylar)
≈ от {n} $ (OLX)|≈ {n} $ dan (OLX)|≈ from {n} $ (OLX)
старая цена от {n} $|eski narx {n} $ dan|old price from {n} $
≈ {n} $ за {n} м² по расчёту|≈ {1} $, {2} m² uchun, hisob bo‘yicha|≈ {n} $ for {n} m², estimated
Цена не указана|Narx ko‘rsatilmagan|Price not stated
{n} м²|{n} m²|{n} m²
{n} км|{n} km|{n} km
{n} из {n}|{2} tadan {1}|{n} of {n}
из них {n} без цены|shundan {n} tasi narxsiz|{n} of them without a price
ещё {n} без цены|yana {n} tasi narxsiz|{n} more without a price
из них {n} без цены застройщика|shundan {n} tasi quruvchi narxisiz|{n} of them without a developer’s price
ещё {n} без цены застройщика|yana {n} tasi quruvchi narxisiz|{n} more without a developer’s price
из них {n} без расчётной цены|shundan {n} tasi hisoblangan narxsiz|{n} of them without an estimate
ещё {n} без расчётной цены|yana {n} tasi hisoblangan narxsiz|{n} more without an estimate
Срок сдачи: {}|Topshirish: {}|Completion: {}
срок сдачи: {}|topshirish: {}|completion: {}
Срок сдачи|Topshirish muddati|Completion
метро {n} км|metro {n} km|metro {n} km
В избранное: {}|Tanlanganlarga: {}|Add to favourites: {}
Ничего не нашлось. Смягчите фильтры: у части домов цена и комнаты не указаны. Сданные дома, где всё продано, — по кнопке «Распроданные и старые».|Hech narsa topilmadi. Filtrlarni yumshating: ayrim uylarda narx va xonalar ko‘rsatilmagan. Hammasi sotilgan uylar — «Sotilgan va eskilari» tugmasida.|Nothing found. Loosen the filters: some homes have no price or room data. Completed, sold-out homes are under “Sold out and old”.
В избранном: {n}|Tanlanganlar: {n}|Favourites: {n}
Для сравнения нужно два дома|Taqqoslash uchun ikkita uy kerak|Pick two homes to compare
← К списку|← Ro‘yxatga|← Back to list
источник|manba|source
Источник|Manba|Source
Источник ({})|Manba ({})|Source ({})
Не указана|Ko‘rsatilmagan|Not stated
Не посчитать|Hisoblab bo‘lmaydi|Can’t estimate
нет метража|maydoni noma’lum|no floor area
нет цены квартиры|xonadon narxi yo‘q|no flat price
нет цены|narx yo‘q|no price
не хватает цены|narx yetarli emas|price missing
{m} сум|{m} so‘m|{m} UZS
сум|so‘m|UZS
{m}|{m}|{m}
{m} сум —|{m} so‘m —|{m} UZS —
старая цена, {d}|eski narx, {d}|old price, {d}
{m} сум за {n} м², из списка квартир|{m} so‘m, {n} m² uchun, xonadonlar ro‘yxatidan|{m} UZS for {n} m², from the flat list
{m} сум — как у|{m} so‘m — xuddi|{m} UZS — same as
застройщика|quruvchidagidek|the developer’s
{m} сум — как у застройщика, но квартир за такую цену в|{m} so‘m — quruvchida shunday, lekin ro‘yxatda|{m} UZS — the developer’s figure, but the list has
списке нет|bunday narxli xonadon yo‘q|no flats at this price
{m} сум, с {}, дата неизвестна|{m} so‘m, {} dan, sanasi noma’lum|{m} UZS, from {}, date unknown
Как посчитали|Qanday hisobladik|How we worked it out
Расчёт 1 м²: {m} сум ÷ {n} м² ≈ {m} сум.|1 m² hisobi: {m} so‘m ÷ {n} m² ≈ {m} so‘m.|Per 1 m²: {m} UZS ÷ {n} m² ≈ {m} UZS.
Считали мы сами по самой дешёвой квартире: цены за м² в источнике нет.|Eng arzon xonadon bo‘yicha o‘zimiz hisobladik: manbada 1 m² narxi yo‘q.|We worked it out from the cheapest flat: the source has no price per m².
Цена квартиры старая, от {d}: сейчас может быть другой.|Xonadon narxi eski, {d}: hozir boshqacha bo‘lishi mumkin.|The flat price is old, {d}: it may have changed.
Цену за 1 м² мы посчитали из цены этой квартиры, поэтому сумма та же.|1 m² narxini shu xonadon narxidan hisobladik, shuning uchun summa bir xil.|We derived the price per m² from this flat’s price, so the amount is the same.
Отдельной цены за 1 м² в источнике нет.|Manbada 1 m² uchun alohida narx yo‘q.|The source gives no separate price per m².
Цена старая, от {d}.|Narx eski, {d}.|The price is old, {d}.
Какая это квартира, источник не пишет.|Bu qaysi xonadon ekanini manba yozmagan.|The source does not say which flat this is.
По цене за метр вышло бы {m} сум ÷ {m} сум за 1 м² ≈ {n} м².|Metr narxi bo‘yicha: {m} so‘m ÷ 1 m² uchun {m} so‘m ≈ {n} m².|By the price per metre it would be {m} UZS ÷ {m} UZS per 1 m² ≈ {n} m².
Метраж посчитали мы: {m} сум ÷ {m} сум за 1 м² ≈ {n} м².|Maydonni o‘zimiz hisobladik: {m} so‘m ÷ 1 m² uchun {m} so‘m ≈ {n} m².|We estimated the area: {m} UZS ÷ {m} UZS per 1 m² ≈ {n} m².
Самая маленькая квартира в списке — {n} м².|Ro‘yxatdagi eng kichik xonadon — {n} m².|The smallest flat in the list is {n} m².
Похоже, цена «от» указана за квартиру больше: маленькие могли продать.|Aftidan, «dan» narxi kattaroq xonadon uchun: kichiklari sotilgan bo‘lishi mumkin.|The “from” price seems to be for a larger flat: the small ones may be sold.
Меньше в списке нет: возможны скидка или старая цена.|Ro‘yxatda bundan kichigi yo‘q: chegirma yoki eski narx bo‘lishi mumkin.|There is nothing smaller in the list: it may be a discount or an old price.
Уточните в отделе продаж.|Sotuv bo‘limidan aniqlang.|Check with the sales office.
Расчёт 1 м²: {m} сум ÷ {n} м², самая маленькая квартира, ≈ {m} сум.|1 m² hisobi: {m} so‘m ÷ {n} m² (eng kichik xonadon) ≈ {m} so‘m.|Per 1 m²: {m} UZS ÷ {n} m², the smallest flat, ≈ {m} UZS.
У застройщика {m} сум: разница не больше 5%.|Quruvchida {m} so‘m: farqi 5% dan oshmaydi.|The developer states {m} UZS: the difference is within 5%.
Считали мы сами.|O‘zimiz hisobladik.|This is our own estimate.
Расчёт по минимальному метражу: {n} м² × {m} сум ≈ {m} сум.|Eng kichik maydon bo‘yicha: {n} m² × {m} so‘m ≈ {m} so‘m.|By the smallest area: {n} m² × {m} UZS ≈ {m} UZS.
Цены застройщика нет.|Quruvchi narxi yo‘q.|There is no developer’s price.
Взяли цену за м² с Yangi Uylar: когда её обновляли, неизвестно, поэтому уточните у застройщика.|1 m² narxini Yangi Uylar saytidan oldik: qachon yangilangani noma’lum, quruvchidan aniqlang.|We used the price per m² from Yangi Uylar: its update date is unknown, so check with the developer.
С ценой застройщика сходится, разница не больше 5%.|Quruvchi narxiga mos, farqi 5% dan oshmaydi.|It matches the developer’s price within 5%.
С ценой застройщика не сходится: возможны скидка, старая цена или эти квартиры уже проданы.|Quruvchi narxiga mos emas: chegirma, eski narx yoki bu xonadonlar sotilgan bo‘lishi mumkin.|It does not match the developer’s price: there may be a discount, an old price, or these flats are sold.
Есть скидка|Chegirma bor|Discount
Акция|Aksiya|Special offer
{}. В ценах выше она может быть не учтена, сами мы её не вычитали. Условия уточните у застройщика.|{}. Yuqoridagi narxlarda u hisobga olinmagan bo‘lishi mumkin, o‘zimiz ayirmadik. Shartlarni quruvchidan aniqlang.|{}. The prices above may not include it; we have not subtracted it. Check the terms with the developer.
{}. Цена за м² выше уже по акции. Условия уточните у застройщика.|{}. Yuqoridagi 1 m² narxi aksiya bo‘yicha. Shartlarni quruvchidan aniqlang.|{}. The price per m² above already includes the offer. Check the terms with the developer.
Как в среднем по району: {}, медиана {n} $/м² по {n} домам|Tuman o‘rtachasi darajasida: {1}, mediana {2} $/m², {3} ta uy bo‘yicha|In line with the district: {1}, median {2} $/m² across {3} homes
На {n}% дешевле обычной цены района: {}, медиана {n} $/м² по {n} домам|Tuman odatiy narxidan {1}% arzon: {2}, mediana {3} $/m², {4} ta uy bo‘yicha|{1}% below the usual district price: {2}, median {3} $/m² across {4} homes
На {n}% дороже обычной цены района: {}, медиана {n} $/м² по {n} домам|Tuman odatiy narxidan {1}% qimmat: {2}, mediana {3} $/m², {4} ta uy bo‘yicha|{1}% above the usual district price: {2}, median {3} $/m² across {4} homes
★ В избранном|★ Tanlangan|★ In favourites
☆ В избранное|☆ Tanlanganlarga|☆ Add to favourites
Квартиры и оплата|Xonadonlar va to‘lov|Flats and payment
Квартиры|Xonadonlar|Flats
Квартиры и цены|Xonadonlar va narxlar|Flats and prices
Первый взнос {n}%|Boshlang‘ich to‘lov {n}%|Down payment {n}%
Платёж, {n} мес.|To‘lov, {n} oy|Payment, {n} months
≈ {n} $ в месяц|oyiga ≈ {n} $|≈ {n} $ a month
Расчёт для самой дешёвой квартиры, без наценки за рассрочку.|Hisob eng arzon xonadon uchun, bo‘lib to‘lash ustamasisiz.|Worked out for the cheapest flat, without an instalment surcharge.
Точный график узнайте у застройщика.|Aniq jadvalni quruvchidan so‘rang.|Ask the developer for the exact schedule.
Где находится|Qayerda joylashgan|Location
метро {} {n} км|metro {} {n} km|metro {} {n} km
центр {n} км|markaz {n} km|centre {n} km
точка примерная|nuqta taxminiy|approximate location
точного места в источнике нет|manbada aniq joyi yo‘q|no exact location in the source
Метро {}|Metro {}|Metro {}
Метро|Metro|Metro
Центр|Markaz|City centre
{n} км пешком|{n} km piyoda|{n} km on foot
{n} км по прямой|to‘g‘ri chiziqda {n} km|{n} km in a straight line
Точка примерная, расстояния неточные.|Nuqta taxminiy, masofalar aniq emas.|The location is approximate, so distances are inexact.
Точка примерная.|Nuqta taxminiy.|The location is approximate.
Точного места в источнике нет, поэтому на карте дома нет.|Manbada aniq joyi yo‘q, shuning uchun uy xaritada ko‘rsatilmagan.|The source gives no exact location, so the home is not on the map.
{} (в обход; по прямой {n} км)|{} (aylanib; to‘g‘ri chiziqda {n} km)|{} (by road; {n} km in a straight line)
{} (по прямой ближе {}, {n} км)|{} (to‘g‘ri chiziqda {} yaqinroq, {n} km)|{} ({} is closer in a straight line, {n} km)
Открыть в Яндекс Картах|Yandex Xaritalarda ochish|Open in Yandex Maps
Район|Tuman|District
Цена «от» — за|«Dan» narxi — maydon|“From” price is for
К району|Tumanga nisbatan|Against district
Квартира от, застройщик|Xonadon, quruvchi narxi|Flat from, developer
Квартира от, расчёт|Xonadon, hisoblangan narx|Flat from, estimate
{n} $ (старая, {d})|{n} $ (eski, {d})|{n} $ (old, {d})
≈ {n} м²|≈ {n} m²|≈ {n} m²
до {n} мес.|{n} oygacha|up to {n} months
есть|bor|available
дальше 15 км|15 km dan uzoq|over 15 km away
До центра|Markazgacha|To the centre
Внимание|Diqqat|Attention
Показаны первые четыре дома из избранного.|Tanlanganlardan birinchi to‘rtta uy ko‘rsatilgan.|Showing the first four favourites.
Домов: {n}|Uylar: {n}|Homes: {n}
На что обратить внимание|Nimaga e’tibor berish kerak|What to watch out for
Этот дом|Bu uy|This home
Застройщик и его фирмы|Quruvchi va uning firmalari|The developer and its companies
Возбуждённое дело — это не приговор.|Qo‘zg‘atilgan ish — bu hukm emas.|An open case is not a conviction.
Подробности в статье.|Tafsilotlar maqolada.|Details are in the article.
Статья об уголовном деле|Jinoyat ishi haqida maqola|Article about a criminal case
Подробности — в блоке «На что обратить внимание»|Tafsilotlar «Nimaga e’tibor berish kerak» bo‘limida|See “What to watch out for” for details
Срок сдачи ({}) прошёл, а дом числится строящимся.|Topshirish muddati ({}) o‘tgan, ammo uy hali qurilayotgan deb ko‘rsatilgan.|The completion date ({}) has passed, but the home is still listed as under construction.
Стройка остановлена по предписанию Минстроя от {d}.|Qurilish Qurilish vazirligining {d} dagi ko‘rsatmasi bilan to‘xtatilgan.|Construction was stopped by a Ministry of Construction order of {d}.
Стройка остановлена по реестру строек, проверено {d}.|Qurilishlar reyestriga ko‘ra qurilish to‘xtatilgan, tekshirildi {d}.|Construction is stopped according to the state register, checked {d}.
Стройка заморожена по реестру строек, проверено {d}.|Qurilishlar reyestriga ko‘ra qurilish muzlatilgan, tekshirildi {d}.|Construction is frozen according to the state register, checked {d}.
Стройка остановлена по реестру строек.|Qurilishlar reyestriga ko‘ra qurilish to‘xtatilgan.|Construction is stopped according to the state register.
Стройка заморожена по реестру строек.|Qurilishlar reyestriga ko‘ra qurilish muzlatilgan.|Construction is frozen according to the state register.
Стройка остановлена по пометке SalomUy.|SalomUy belgisiga ko‘ra qurilish to‘xtatilgan.|Construction is stopped according to SalomUy.
Стройка заморожена по пометке SalomUy.|SalomUy belgisiga ko‘ra qurilish muzlatilgan.|Construction is frozen according to SalomUy.
Стройка остановлена.|Qurilish to‘xtatilgan.|Construction is stopped.
Стройка заморожена.|Qurilish muzlatilgan.|Construction is frozen.
Дата остановки неизвестна.|To‘xtatilgan sanasi noma’lum.|The stop date is unknown.
У застройщика {}.|Quruvchida: {}.|The developer has: {}.
{n} другая стройка стоит|yana {n} ta qurilish to‘xtagan|{n} other stalled project
{n} другие стройки стоят|yana {n} ta qurilish to‘xtagan|{n} other stalled projects
{n} других строек стоят|yana {n} ta qurilish to‘xtagan|{n} other stalled projects
срок сдачи прошёл ещё у {n} дома|yana {n} ta uyning muddati o‘tgan|{n} more home past its completion date
срок сдачи прошёл ещё у {n} домов|yana {n} ta uyning muddati o‘tgan|{n} more homes past their completion date
Задержки, остановки или суды у фирм: {}.|Kechikish, to‘xtash yoki sud ishlari bor firmalar: {}.|Companies with delays, stoppages or court cases: {}.
Подробнее|Batafsil|Details
Подробнее: {}|Batafsil: {}|Details: {}
Фото и видео пока не нашлось.|Surat va video hali topilmadi.|No photos or videos yet.
Фото, источник|Suratlar, manba|Photos, source
Ход стройки, источник|Qurilish jarayoni, manba|Construction progress, source
{d}, ход стройки|{d}, qurilish jarayoni|{d}, construction progress
Открыть фото {n}|{n}-suratni ochish|Open photo {n}
Видео|Video|Video
Смотреть видео|Videoni ko‘rish|Watch video
Открыть на YouTube|YouTube’da ochish|Open on YouTube
нашли на|topilgan joyi|found on
{n} фото|{n} ta surat|{n} photos
{n} видео|{n} ta video|{n} videos
Ещё {n} фото|Yana {n} ta surat|{n} more photos
Ещё {n} видео|Yana {n} ta video|{n} more videos
Ещё {n} фото, {n} видео|Yana {n} ta surat, {n} ta video|{n} more photos, {n} videos
Ещё {n}|Yana {n}|{n} more
Предыдущее|Oldingi|Previous
Следующее|Keyingi|Next
Новости и отзывы|Yangiliklar va sharhlar|News and reviews
пока ничего нет|hozircha hech narsa yo‘q|nothing yet
про дом {n}|uy haqida {n}|about the home {n}
про застройщика {n}|quruvchi haqida {n}|about the developer {n}
отзывы и жалобы {n}|sharh va shikoyatlar {n}|reviews and complaints {n}
Про дом|Uy haqida|About the home
Про застройщика|Quruvchi haqida|About the developer
Отзывы и жалобы|Sharh va shikoyatlar|Reviews and complaints
Это слова покупателей и ведомств, сами мы их не проверяли.|Bu xaridorlar va idoralar so‘zlari, o‘zimiz tekshirmaganmiz.|These are the words of buyers and agencies; we have not verified them.
Хорошие оценки бывают заказными.|Yaxshi baholar buyurtma bo‘lishi mumkin.|Good ratings can be paid for.
Пока не собрали.|Hali yig‘ilmagan.|Not collected yet.
Это не значит, что жалоб нет.|Bu shikoyat yo‘q degani emas.|That does not mean there are no complaints.
Оценка {n} из 5|Baho {n} / 5|Rating {n} out of 5
Оценок: {n}|Baholar soni: {n}|Ratings: {n}
Жалобы|Shikoyatlar|Complaints
Отзывы|Sharhlar|Reviews
Яндекс Карты|Yandex Xaritalar|Yandex Maps
Telegram застройщика|quruvchi Telegrami|developer’s Telegram
со слов застройщика|quruvchi so‘zidan|according to the developer
материал компании|kompaniya materiali|company material
Стройка|Qurilish|Construction
Сдача|Topshirish|Completion
Старт продаж|Sotuv boshlandi|Sales launch
Приостановка|To‘xtatish|Suspension
Срок|Muddat|Deadline
Проект|Loyiha|Project
Документы|Hujjatlar|Documents
Цена|Narx|Price
Продано|Sotilgan|Sold
Суд|Sud|Court
Уголовное дело|Jinoyat ishi|Criminal case
Перенос срока|Muddat ko‘chirildi|Deadline moved
{n} → {n} $/м² ({n}%), по сегодняшнему курсу|{n} → {n} $/m² ({n}%), bugungi kurs bo‘yicha|{n} → {n} $/m² ({n}%), at today’s rate
Застройщик {l}|Quruvchi {l}|Developer {l}
Застройщик Дирекция «Новый Ташкент»|Quruvchi: «Yangi Toshkent» direksiyasi|Developer: New Tashkent Directorate
Дирекция Olmazor Business City (хокимият Ташкента)|Olmazor Business City direksiyasi (Toshkent hokimligi)|Olmazor Business City Directorate (Tashkent city hall)
Это не первый его дом. Других уже сдано: {n}|Bu uning birinchi uyi emas. Topshirilgan boshqa uylari: {n}|This is not its first home. Others completed: {n}
Сданных домов у застройщика не нашли|Quruvchining topshirilgan uylari topilmadi|No completed homes found for this developer
Источник вместо застройщика указал название дома, поэтому историю проверить нельзя|Manba quruvchi o‘rniga uy nomini yozgan, shuning uchun tarixini tekshirib bo‘lmaydi|The source gives the home’s name instead of the developer, so its history can’t be checked
Подтверждённых других домов застройщика не нашли. Возможно, это его первый дом|Quruvchining tasdiqlangan boshqa uylari topilmadi. Ehtimol, bu uning birinchi uyi|No confirmed other homes by this developer were found. This may be its first
Других домов застройщика не нашли. Возможно, это его первый дом|Quruvchining boshqa uylari topilmadi. Ehtimol, bu uning birinchi uyi|No other homes by this developer were found. This may be its first
Другие дома: {}|Boshqa uylari: {}|Other homes: {}
Компания основана в {n} году|Kompaniya {n}-yilda tashkil etilgan|Company founded in {n}
Возможно, тоже его ({n})|Ehtimol, bular ham uniki ({n})|Possibly also theirs ({n})
Совпало только название компании, связь не подтверждена.|Faqat kompaniya nomi mos keldi, aloqasi tasdiqlanmagan.|Only the company name matches; the link is not confirmed.
По нашей карте и каталогам Domtut и SalomUy.|Xaritamiz hamda Domtut va SalomUy kataloglari bo‘yicha.|Based on our map and the Domtut and SalomUy catalogues.
Каталоги неполные: старых домов в них может не быть.|Kataloglar to‘liq emas: eski uylar bo‘lmasligi mumkin.|The catalogues are incomplete: older homes may be missing.
точного места нет|aniq joyi yo‘q|no exact location
Юрлица и связанные компании|Yuridik shaxslar va bog‘liq kompaniyalar|Legal entities and related companies
фирм {n}|firmalar: {n}|companies {n}
с делом {n}|ish ochilgan: {n}|with a case {n}
с проблемами {n}|muammoli: {n}|with problems {n}
Сверьте с договором: деньги вы платите фирме из договора, а не бренду.|Shartnoma bilan solishtiring: pulni brendga emas, shartnomadagi firmaga to‘laysiz.|Check your contract: you pay the company named in it, not the brand.
строит этот дом|shu uyni quradi|building this home
есть дело|ish ochilgan|has a case
есть проблемы|muammolar bor|has problems
проблем не нашли|muammo topilmadi|no problems found
дел не нашли|ish topilmadi|no cases found
ещё не проверяли|hali tekshirilmagan|not checked yet
Карточка фирмы|Firma sahifasi|Company record
ИНН {n}|STIR {n}|Tax ID {n}
Строит дом {}|Uyni quradi: {}|Building {}
Связанная компания|Bog‘liq kompaniya|Related company
Продавец|Sotuvchi|Seller
Заказчик|Buyurtmachi|Client
фирма зарегистрирована в {n} году|firma {n}-yilda ro‘yxatdan o‘tgan|registered in {n}
не ликвидирована|tugatilmagan|not liquidated
действующая|faoliyatda|active
{}. Реестр Shaffof qurilish: заказчик стройки в {n} м от точки дома, название совпало|{}. Shaffof qurilish reyestri: uy nuqtasidan {n} m dagi qurilish buyurtmachisi, nomi mos|{}. Shaffof qurilish register: client of a site {n} m from the home, name matches
По реестру Shaffof qurilish: {}|Shaffof qurilish reyestri bo‘yicha: {}|In the Shaffof qurilish register: {}
Уголовные дела|Jinoyat ishlari|Criminal cases
Задержки и другие проблемы|Kechikishlar va boshqa muammolar|Delays and other problems
не нашли, искали {d}|topilmadi, qidirildi {d}|none found, searched {d}
не нашли в новостях, искали {d}|yangiliklarda topilmadi, qidirildi {d}|none found in the news, searched {d}
ещё не искали|hali qidirilmagan|not searched yet
В новостях ещё не искали.|Yangiliklarda hali qidirilmagan.|News not searched yet.
по реестру строек остановлено: {n}, дата остановки в реестре не указана|qurilishlar reyestrida to‘xtatilgan: {n}, sanasi ko‘rsatilmagan|stopped in the state register: {n}, no stop date given
Маршрут|Marshrut|Route
Фото и отзывы|Surat va sharhlar|Photos and reviews
Рейтинг на Яндекс Картах|Yandex Xaritalardagi reyting|Rating on Yandex Maps
Часы: {}|Ish vaqti: {}|Hours: {}
круглосуточно|kecha-kunduz|24 hours
Сайт|Sayt|Website
Адрес: ©|Manzil: ©|Address: ©
рассрочка до {n} мес., взнос {n}%|{n} oygacha bo‘lib to‘lash, boshlang‘ich to‘lov {n}%|instalments up to {n} months, {n}% down
рассрочка до {n} мес.|{n} oygacha bo‘lib to‘lash|instalments up to {n} months
рассрочка {n} мес.|bo‘lib to‘lash {n} oy|instalments {n} months
взнос {n}%|boshlang‘ich to‘lov {n}%|{n}% down
есть разрешение на стройку (пометка SalomUy)|qurilish ruxsatnomasi bor (SalomUy belgisi)|has a building permit (per SalomUy)
цена по запросу|narx so‘rov bo‘yicha|price on request
Yangi Uylar: от {m} сум/м² (дата цены неизвестна)|Yangi Uylar: {m} so‘m/m² dan (narx sanasi noma’lum)|Yangi Uylar: from {m} UZS/m² (price date unknown)
класс: комфорт|klass: komfort|class: comfort
класс: бизнес|klass: biznes|class: business
класс: премиум|klass: premium|class: premium
класс: элитный|klass: elit|class: luxury
часть очередей сдана|ayrim navbatlari topshirilgan|some phases completed
скидка {n}% больше не указана на SalomUy ({d})|{n}% chegirma SalomUy’da endi ko‘rsatilmagan ({d})|{n}% discount no longer shown on SalomUy ({d})
скидка до {n}% при полной оплате|to‘liq to‘lovda {n}% gacha chegirma|up to {n}% off for full payment
скидка {n}%|{n}% chegirma|{n}% discount
{n}% при полной оплате|to‘liq to‘lovda {n}%|{n}% for full payment
до {n}% при полной оплате|to‘liq to‘lovda {n}% gacha|up to {n}% for full payment
{n}%|{n}%|{n}%
продано (пометка Domtut)|sotilgan (Domtut belgisi)|sold (per Domtut)
продано по данным SalomUy|SalomUy ma’lumotiga ko‘ra sotilgan|sold according to SalomUy
Domtut: продано|Domtut: sotilgan|Domtut: sold
Domtut: сдан в {n}|Domtut: {n}-yilda topshirilgan|Domtut: completed in {n}
OLX: сдан в {n} — проверить|OLX: {n}-yilda topshirilgan — tekshirish kerak|OLX: completed in {n} — to be checked
OLX: сдача {} (дата неизвестна)|OLX: topshirish {} (sanasi noma’lum)|OLX: completion {} (date unknown)
OLX: сдача {}|OLX: topshirish {}|OLX: completion {}
Domtut: сдача {}|Domtut: topshirish {}|Domtut: completion {}
Yangi Uylar: сдача {}|Yangi Uylar: topshirish {}|Yangi Uylar: completion {}
immo.uz: сдача {}|immo.uz: topshirish {}|immo.uz: completion {}
сайт застройщика: сдача {}|quruvchi sayti: topshirish {}|developer’s site: completion {}
каталог: сдан в {n}|katalog: {n}-yilda topshirilgan|catalogue: completed in {n}
каталог: сдан|katalog: topshirilgan|catalogue: completed
{n} квартир|{n} ta xonadon|{n} flats
{n} квартиры|{n} ta xonadon|{n} flats
{n} квартира|{n} ta xonadon|{n} flats
{n} этажей|{n} qavat|{n} floors
{n} этажа|{n} qavat|{n} floors
«цена от» — за {n} м², в продаже {n} м² (SalomUy, {d})|«dan» narxi — {n} m² uchun, sotuvda {n} m² (SalomUy, {d})|“from” price is for {n} m²; {n} m² on sale (SalomUy, {d})
⚠ стройка приостановлена (пометка SalomUy)|⚠ qurilish to‘xtatilgan (SalomUy belgisi)|⚠ construction suspended (per SalomUy)
⚠ стройка заморожена (пометка SalomUy)|⚠ qurilish muzlatilgan (SalomUy belgisi)|⚠ construction frozen (per SalomUy)
Domtut: от {m} сум, {m} сум/м² ({d}, цене больше года)|Domtut: {m} so‘m dan, {m} so‘m/m² ({d}, narx bir yildan eski)|Domtut: from {m} UZS, {m} UZS/m² ({d}, over a year old)
Domtut: от {m} сум, {m} сум/м² ({d})|Domtut: {m} so‘m dan, {m} so‘m/m² ({d})|Domtut: from {m} UZS, {m} UZS/m² ({d})
Domtut: от {m} сум|Domtut: {m} so‘m dan|Domtut: from {m} UZS
OLX: от {m} сум (дата неизвестна)|OLX: {m} so‘m dan (sanasi noma’lum)|OLX: from {m} UZS (date unknown)
OLX: обычная цена {m} сум/м² по {n} объявлениям ({d})|OLX: odatiy narx {m} so‘m/m², {n} ta e’lon bo‘yicha ({d})|OLX: usual price {m} UZS/m² from {n} listings ({d})
SalomUy: «сдан» с {d} — похоже, по дате срока|SalomUy: {d} dan «topshirilgan» — aftidan, muddat sanasi bo‘yicha|SalomUy: “completed” since {d} — probably set by the deadline date
реестр сдачу не подтверждает|reyestr topshirilganini tasdiqlamaydi|the register does not confirm completion
источник — рекламный материал|manba — reklama materiali|source is promotional material
цены и сроки не названы|narx va muddatlar aytilmagan|prices and dates not announced
срок сдачи и цена не указаны|topshirish muddati va narx ko‘rsatilmagan|completion date and price not stated
цена без даты|narx sanasiz|undated price
дата = дата проверки|sana = tekshirilgan sana|date = date checked
Shaffof qurilish: строится, срок {} ({d})|Shaffof qurilish: qurilmoqda, muddat {} ({d})|Shaffof qurilish: under construction, due {} ({d})
Shaffof qurilish: строится, срок был {} ({d})|Shaffof qurilish: qurilmoqda, muddat {} edi ({d})|Shaffof qurilish: under construction, was due {} ({d})
Shaffof qurilish: остановлена, срок был {} ({d})|Shaffof qurilish: to‘xtatilgan, muddat {} edi ({d})|Shaffof qurilish: stopped, was due {} ({d})
Shaffof qurilish: сдан ({d})|Shaffof qurilish: topshirilgan ({d})|Shaffof qurilish: completed ({d})
Yangi Uylar указывает сдачу в {}, раньше в таблице стоял {} (дата — когда заметили)|Yangi Uylar topshirishni {} deb ko‘rsatadi, avval jadvalda {} edi (sana — biz payqagan kun)|Yangi Uylar now gives completion as {}; the table previously said {} (date is when we noticed)
В реестре строек дом сдан (дата — когда заметили)|Qurilishlar reyestrida uy topshirilgan (sana — biz payqagan kun)|The state register shows the home as completed (date is when we noticed)
В реестре строек остановлена (дата — когда заметили)|Qurilishlar reyestrida to‘xtatilgan (sana — biz payqagan kun)|The state register shows construction as stopped (date is when we noticed)
Началась выдача ключей|Kalitlar topshirila boshlandi|Keys are being handed over
Первые жильцы получили ключи|Birinchi xonadon egalari kalitlarini oldi|The first residents have received their keys
Ключи получили первые жители|Birinchi xonadon egalari kalitlarini oldi|The first residents have received their keys
Котлован готов, начались строительные работы|Kotlovan tayyor, qurilish ishlari boshlandi|The foundation pit is ready and construction has begun
в реестре дом не нашли|reyestrda uy topilmadi|home not found in the register
Мирзо-Улугбекский|Mirzo Ulug‘bek|Mirzo Ulugbek
Янгиюльский|Yangiyo‘l tumani|Yangiyul district
Янгиюль|Yangiyo‘l|Yangiyul
Нурафшан|Nurafshon|Nurafshon
Зангиатинский|Zangiota|Zangiata
Юнусабадский|Yunusobod|Yunusabad
Куйичирчикский|Quyi Chirchiq|Quyichirchik
Яшнабадский|Yashnobod|Yashnabad
Сергелийский|Sergeli|Sergeli
Новый Ташкент|Yangi Toshkent|New Tashkent
Янгиташкентский|Yangi Toshkent|New Tashkent
Шайхантахурский|Shayxontohur|Shaykhantakhur
Бектемирский|Bektemir|Bektemir
Чиланзарский|Chilonzor|Chilanzar
Мирабадский|Mirobod|Mirabad
Кибрайский|Qibray|Kibray
Ташкентский|Toshkent tumani|Tashkent district
Янгихаётский|Yangihayot|Yangikhayot
Учтепинский|Uchtepa|Uchtepa
Яккасарайский|Yakkasaroy|Yakkasaray
Алмалык|Olmaliq|Almalyk
Ахангаран|Ohangaron|Akhangaran
Ангрен|Angren|Angren
Бекабад|Bekobod|Bekabad
Чирчик|Chirchiq|Chirchik
Бостанлыкский|Bo‘stonliq|Bostanlyk
Юкоричирчикский|Yuqori Chirchiq|Yukorichirchik
Келес|Keles|Keles
Пскентский|Piskent|Pskent
Алмазарский|Olmazor|Almazar
Ташкентская область|Toshkent viloyati|Tashkent region
Ташкент|Toshkent|Tashkent
{} район|{} tumani|{} district
{} р-н|{} tumani|{} district
Буюк Ипак Йули|Buyuk Ipak Yo‘li|Buyuk Ipak Yuli
Яшнабад|Yashnobod|Yashnabad
Беруни|Beruniy|Beruni
Куйлюк|Qo‘yliq|Kuylyuk
Юнусабад|Yunusobod|Yunusabad
Дустлик|Do‘stlik|Dustlik
Новза|Novza|Novza
Чиланзар|Chilonzor|Chilanzar
Туркистан|Turkiston|Turkiston
Сергели|Sergeli|Sergeli
Рахат|Rohat|Rokhat
Алмазар|Olmazor|Almazar
Курувчилар|Quruvchilar|Kuruvchilar
Узгариш|O‘zgarish|Uzgarish
Гафур Гулям|G‘afur G‘ulom|Gafur Gulyam
Пушкин|Pushkin|Pushkin
Туран|Turon|Turon
Мирзо Улугбек|Mirzo Ulug‘bek|Mirzo Ulugbek
Бадамзар|Bodomzor|Bodomzor
Шахристан|Shahriston|Shakhriston
Айбек|Oybek|Oybek
Машиносозлар|Mashinasozlar|Mashinasozlar
Алмас|Olmos|Olmos
Ханабад|Xonobod|Khonobod
Тузель|Tuzel|Tuzel
Чинар|Chinor|Chinor
Минор|Minor|Minor
Кипчак|Qipchoq|Kipchak
Чаштепа|Choshtepa|Choshtepa
Минг Урик|Ming O‘rik|Ming Urik
Киёт|Qiyot|Kiyot
Миллий Бог|Milliy Bog‘|Milliy Bog
Тинчлик|Tinchlik|Tinchlik
Амира Тимура|Amir Temur|Amir Temur
Хамид Алимджан|Hamid Olimjon|Khamid Olimjon
Матонат|Matonat|Matonat
Мустакиллик майдони|Mustaqillik maydoni|Mustakillik Maydoni
Янгиабад|Yangiobod|Yangiabad
Дружба Народов|Xalqlar do‘stligi|Xalqlar Dustligi
Технопарк|Texnopark|Technopark
Алишер Навои|Alisher Navoiy|Alisher Navoi
в плане Нового Ташкента|Yangi Toshkent rejasida|in the New Tashkent plan
планируется|rejalashtirilgan|planned
готовят площадку|maydon tayyorlanmoqda|site being prepared
построен|qurilgan|built
срок на карте дирекции не указан|direksiya xaritasida muddat ko‘rsatilmagan|no date on the directorate’s map
срок не назван|muddat aytilmagan|no date announced
до {n} этажей на карте дирекции, срок не указан|direksiya xaritasida {n} qavatgacha, muddat ko‘rsatilmagan|up to {n} floors on the directorate’s map, no date
первые здания открыты в августе 2026|birinchi binolar 2026-yil avgustda ochilgan|first buildings opened in August 2026
к чемпионату мира U-20 2027 года|2027-yilgi U-20 jahon chempionatiga|for the 2027 U-20 World Cup
старт {d}; точка — участок «Больница» на карте дирекции|boshlandi {d}; nuqta — direksiya xaritasidagi «Shifoxona» maydoni|started {d}; location is the “Hospital” plot on the directorate’s map
старт в сентябре 2025|2025-yil sentabrda boshlandi|started in September 2025
открытие ожидают в 2030 году; старый аэропорт планируют закрыть|ochilishi 2030-yilda kutilmoqda; eski aeroportni yopish rejalashtirilgan|opening expected in 2030; the old airport is due to close
проект утверждён {d}|loyiha tasdiqlangan: {d}|project approved {d}
проект на экспертизе (июль 2026)|loyiha ekspertizada (2026-yil iyul)|project under review (July 2026)
вся линия — к 1 сентября 2028 года по проекту; дирекция: «за год-два не закончить»|butun liniya — loyiha bo‘yicha 2028-yil 1-sentabrgacha; direksiya: bir-ikki yilda tugamaydi|whole line due by 1 September 2028; the directorate says it will take more than a year or two
10 станций от «Пушкина», по проекту к 1 сентября 2028 года|«Pushkin»dan 10 ta bekat, loyiha bo‘yicha 2028-yil 1-sentabrgacha|10 stations from Pushkin, due by 1 September 2028
первый этап линии от «Мингурика», срок не назван|«Ming O‘rik»dan liniyaning birinchi bosqichi, muddat aytilmagan|first stage of the line from Ming Urik, no date
второй этап линии от «Мингурика», срок не назван|«Ming O‘rik»dan liniyaning ikkinchi bosqichi, muddat aytilmagan|second stage of the line from Ming Urik, no date
Стадион «Янги Тошкент», 55 тыс. мест|«Yangi Toshkent» stadioni, 55 ming o‘rin|Yangi Toshkent Stadium, 55,000 seats
Университет «Новый Узбекистан»|«Yangi O‘zbekiston» universiteti|New Uzbekistan University
Педагогический университет им. Низами|Nizomiy nomidagi pedagogika universiteti|Nizami Pedagogical University
Центральная больница Нового Ташкента, {n} коек|Yangi Toshkent markaziy shifoxonasi, {n} o‘rin|New Tashkent Central Hospital, {n} beds
Клиника CAU Hospital|CAU Hospital klinikasi|CAU Hospital
Городской парк|Shahar bog‘i|City Park
Парк чудес и гольф-центр|Mo‘jizalar bog‘i va golf markazi|Miracle Park and golf centre
Аквапарк и лунапарк|Akvapark va lunapark|Water park and funfair
Парк дружбы народов|Xalqlar do‘stligi bog‘i|Friendship of Peoples Park
Административный центр|Ma’muriy markaz|Administrative centre
Министерства и ведомства|Vazirlik va idoralar|Ministries and agencies
Национальный драматический театр|Milliy drama teatri|National Drama Theatre
Центр творчества и макома им. Навои|Navoiy nomidagi ijod va maqom markazi|Navoi Centre for Arts and Maqom
Выставочный дворец|Ko‘rgazma saroyi|Exhibition Palace
Юридический университет|Yuridik universitet|University of Law
Университет Webster|Webster universiteti|Webster University
Спортивная академия|Sport akademiyasi|Sports Academy
Транспортно-пересадочный узел|Transport almashinuv markazi|Transport interchange
Небоскрёб {n} м, офисы|{n} m osmono‘par bino, ofislar|{n} m skyscraper, offices
Зелёный остров|Yashil orol|Green Island
Новый аэропорт Ташкента|Toshkentning yangi aeroporti|New Tashkent airport
Bektemir Business City, {n} га|Bektemir Business City, {n} ga|Bektemir Business City, {n} ha
Высотка в Tashkent City (Укчи)|Tashkent City’dagi baland bino (O‘qchi)|High-rise in Tashkent City (Ukchi)
Отель и резиденции Ritz-Carlton|Ritz-Carlton mehmonxonasi va rezidensiyalari|Ritz-Carlton hotel and residences
Tonino Lamborghini Residences, отель и бизнес-центр|Tonino Lamborghini Residences, mehmonxona va biznes-markaz|Tonino Lamborghini Residences, hotel and business centre
Отель 5★ в High Town City, {n} этажа|High Town City’dagi 5★ mehmonxona, {n} qavat|5★ hotel in High Town City, {n} floors
Путепровод Мирзо Улугбека — Буюк Ипак Йули|Mirzo Ulug‘bek — Buyuk Ipak Yo‘li yo‘l o‘tkazgichi|Mirzo Ulugbek — Buyuk Ipak Yuli overpass
Метро в Новый Ташкент, станция {n} из {n}|Yangi Toshkent metrosi, {1}-bekat ({2} tadan)|Metro to New Tashkent, station {n} of {n}
Конечная метро у ТТЗ|TTZ yonidagi oxirgi metro bekati|Metro terminus near TTZ
Метро до Южного вокзала|Janubiy vokzalgacha metro|Metro to the South railway station
Метро до Ипподрома|Ippodromgacha metro|Metro to Ippodrom
Амфитеатр (Новый Ташкент)|Amfiteatr (Yangi Toshkent)|Amphitheatre (New Tashkent)
`.trim().split("\n").map(l => l.split("|"));

const NUM = String.raw`[+−-]?\d[\d\s.,–—-]*\+?`, W = {n: NUM, m: String.raw`\d[\d\s.,]*(?: млн| млрд)?`, d: String.raw`\d\d\.\d\d\.\d{4}`, l: "[^а-яёА-ЯЁ]+", "": ".+?"};
const EX = new Map, T = [];
for (const [ru, uz, en] of DICT) {
  if (!ru.includes("{")) { EX.set(ru, {uz, en}); continue; }
  const kinds = [], re = ru.split(/(\{[nmdl]?\})/).map(x => { const k = /^\{([nmdl]?)\}$/.exec(x); if (!k) return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); kinds.push(k[1]); return "(" + W[k[1]] + ")"; }).join("");
  T.push({re: new RegExp("^" + re + "$"), kinds, uz, en});
}
/* сначала более подробные строки, чтобы общие («Метро …») их не перехватили; с {} — после деления по запятым */
const size = t => t.re.source.length - 12 * t.kinds.length;
T.sort((a, b) => size(b) - size(a));
const T1 = T.filter(t => !t.kinds.includes("")), T2 = T.filter(t => t.kinds.includes(""));
const LS = ["ru", "uz", "en"], CYR = /[а-яё]/i;
let lang = "ru"; try { const s = localStorage.getItem("lang"); if (LS.includes(s)) lang = s; } catch {}
const Q = {uz: "$2-yil $1-chorak", en: "Q$1 $2"};
const fix = (v, k) => { v = v.trim(); if (k === "m") v = v.replace(/ млн$/, lang === "en" ? " million" : " mln").replace(/ млрд$/, lang === "en" ? " billion" : " mlrd"); return lang === "en" && /^\d+,\d{1,2}(\D|$)/.test(v) ? v.replace(",", ".") : v; };
let cache = new Map;
/* core: строка целиком или null, если перевода нет */
function core(s, part) {
  if (!CYR.test(s)) return s;
  const e = EX.get(s) || EX.get(s + "."); if (e) return EX.has(s) ? e[lang] : e[lang].replace(/\.$/, "");
  if (/^(\d кв\. \d{4})( — \d кв\. \d{4})?$/.test(s)) return s.replace(/(\d) кв\. (\d{4})/g, Q[lang]);
  const use = L => { for (const t of L) { const m = t.re.exec(s); if (!m) continue;
    const v = m.slice(1).map((x, i) => t.kinds[i] ? fix(x, t.kinds[i]) : all(x)); let i = 0;
    return t[lang].replace(/\{([nmdl]?|\d)\}/g, (_, k) => /\d/.test(k) ? v[k - 1] : v[i++]); } return null; };
  const commas = full => { if (!s.includes(", ")) return null; const q = s.split(", "), r = q.map(x => core(x, part)); return (full ? r.every(x => x != null && !CYR.test(x)) : r.some(x => x != null)) ? r.map((x, i) => x ?? q[i]).join(", ") : null; };
  let m, x = use(T1) ?? commas(true) ?? use(T2); if (x != null) return x;
  if (m = /^([,.;:·—]\s+)(.+)$/.exec(s)) { const r = core(m[2], part); if (r != null) return m[1] + r; }
  for (const sep of [" · ", "; "]) if (s.includes(sep)) return s.split(sep).map(all).join(sep);
  const p = s.split(/(?<=[.:]) (?=[А-ЯЁ])/); if (p.length > 1) { const r = p.map(x => core(x, part)); if (r.some((x, i) => x != null && x !== p[i])) return r.map((x, i) => x ?? p[i]).join(" "); }
  if (m = /^(.+?)(\s*[.,:;·])$/.exec(s)) { const r = core(m[1], part); if (r != null) return r + m[2]; }
  if (part) return commas(false);
  return null;
}
const all = s => core(s) ?? s;
function tr(s, part) {
  if (lang === "ru" || !s || !CYR.test(s)) return s;
  const key = (part ? "1" : "0") + s, c = cache.get(key); if (c != null) return c;
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), b = m[2].replace(/[\u00a0\s]+/g, " "), r = core(b, part);
  /* нашли перевод → вернуть неразрывные пробелы в числах и у знака доллара */
  const out = r == null ? s : m[1] + r.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(/ \$/g, "\u00a0$") + m[3];
  cache.set(key, out); return out;
}
const ORG = new WeakMap, AT = ["aria-label", "title"], AO = new WeakMap;
function text(n) {
  const o = ORG.get(n); let src = n.nodeValue; if (o && o.out === src) src = o.src; else if (!CYR.test(src)) return;
  const tag = n.parentNode?.nodeName; if (tag === "SCRIPT" || tag === "STYLE" || n.parentElement?.closest("[data-nt]")) return;
  const out = tr(src, !!n.parentElement?.closest("[data-part]")); ORG.set(n, {src, out}); if (n.nodeValue !== out) n.nodeValue = out;
}
function attr(el) { for (const a of AT) { const v = el.getAttribute(a); if (!v) continue; const m = AO.get(el) || {}; const o = m[a]; const src = o && o.out === v ? o.src : v; if (!o && !CYR.test(v)) continue; const out = tr(src); m[a] = {src, out}; AO.set(el, m); if (v !== out) el.setAttribute(a, out); } }
function walk(r) {
  if (r.nodeType === 3) return text(r); if (r.nodeType !== 1) return; attr(r);
  const w = document.createTreeWalker(r, 5); while (w.nextNode()) w.currentNode.nodeType === 3 ? text(w.currentNode) : attr(w.currentNode);
}
new MutationObserver(l => { if (lang === "ru") return; for (const m of l) if (m.type === "childList") m.addedNodes.forEach(walk); else if (m.type === "characterData") text(m.target); else attr(m.target); })
  .observe(document.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: AT});
const TITLE = document.title;
function paint() { document.documentElement.lang = lang; document.title = tr(TITLE); document.querySelectorAll("#lng button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang)); walk(document.body); }
window.I18 = {get lang() { return lang; }, tr, get loc() { return lang === "en" ? "en-US" : "ru-RU"; },
  /* название района на всех языках — для поиска */
  any: s => { const e = EX.get(s); return e ? s + " " + e.uz + " " + e.en : s || ""; }, redraw: null,
  set(l) { if (!LS.includes(l) || l === lang) return; lang = l; cache = new Map; try { localStorage.setItem("lang", l); } catch {} window.I18.redraw?.(); paint(); }};
document.getElementById("lng").onclick = e => { const b = e.target.closest("button"); if (b) window.I18.set(b.dataset.l); };
paint();
})();
