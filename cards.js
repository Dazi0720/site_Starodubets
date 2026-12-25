// Карточки консолей ведут на страницу с подробным описанием: console.html?id=имя_фото
const info = {
'Sega_SG-1000.jpg':['sega','Первая домашняя консоль Sega вышла в Японии в один день с Famicom от Nintendo. По «железу» она была близка к домашним компьютерам того времени.'],
'sega_master_system.jpg':['sega','Переработанная версия Sega Mark III. Особенно долгую жизнь получила в Европе и Бразилии. Среди аксессуаров были световой пистолет и 3D-очки.'],
'sega_mega_drive.jpg':['sega','Построена на процессоре Motorola 68000. В Северной Америке продавалась под названием Genesis, а соперничество с SNES стало символом «консольных войн».'],
'sega_game_gear.jpg':['sega','Портативная консоль с цветным подсвечиваемым экраном. Питалась от шести батареек AA и быстро их расходовала. Был даже ТВ-тюнер.'],
'sega_CD.jpg':['sega','Приставка-дополнение к Mega Drive с приводом компакт-дисков. Позволяла добавлять в игры видео и музыку CD-качества.'],
'sega_32x.jpg':['sega','Дополнение, вставлявшееся в слот картриджа Mega Drive и добавлявшее 32-битные возможности. Игр вышло мало, и поддержку быстро свернули.'],
'sega_saturn.jpg':['sega','Имела два основных процессора и была сильна в 2D-графике, но сложна для разработчиков. Уступила PlayStation на большинстве рынков.'],
'sega_dreamcast.jpg':['sega','Одна из первых консолей со встроенным модемом. Использовала диски GD-ROM и карту памяти VMU с экраном. Последняя консоль Sega.'],
'NES.jpg':['nintendo','В Японии называлась Famicom. Помогла возродить рынок видеоигр в США после кризиса 1983 года. Здесь начались серии Super Mario Bros. и The Legend of Zelda.'],
'game_boy.jpg':['nintendo','Портативная консоль с монохромным экраном, созданная командой Гумпэя Ёкои. Прославилась долгой работой от батареек, Tetris и Pokémon.'],
'SNES.jpg':['nintendo','16-битный преемник NES. Благодаря режиму Mode 7 создавала эффект объёма, а чип Super FX позволил выпустить 3D-игру Star Fox.'],
'nintendo_64.jpeg':['nintendo','Использовала картриджи, когда конкуренты перешли на диски. Геймпад с аналоговым стиком и четыре порта сделали её удобной для игры компанией.'],
'GBA.jpg':['nintendo','32-битная портативная консоль, совместимая с играми Game Boy. Позже вышла складная модель SP с подсветкой и аккумулятором.'],
'Nintendo_GameCube.jpg':['nintendo','Компактный «кубик» с ручкой для переноски и мини-дисками. Первая домашняя консоль Nintendo на оптических носителях.'],
'nintendi_DS.jpg':['nintendo','Два экрана, нижний из них сенсорный, и встроенный микрофон. Одна из самых продаваемых консолей в истории.'],
'WII.jpg':['nintendo','Контроллер Wii Remote распознавал движения, и играть стали даже те, кто раньше не интересовался консолями. Хит — Wii Sports.'],
'nintendo_3DS.jpg':['nintendo','Показывала трёхмерное изображение без специальных очков. Поддерживала игры для Nintendo DS.'],
'WII_U.jpg':['nintendo','Геймпад со встроенным экраном позволял играть без телевизора рядом с консолью. Продажи были слабыми, но многие игры позже переехали на Switch.'],
'nintrndo_switch.png':['nintendo','Гибрид: подключается к телевизору через док-станцию или используется как портативная. Боковые контроллеры Joy-Con снимаются.'],
'PS1.jpg':['sony','Началась с неудавшегося совместного проекта Sony и Nintendo по созданию дисковода. Первая консоль, продажи которой превысили 100 миллионов.'],
'PS2.png':['sony','Самая продаваемая консоль в истории. Читала DVD, поэтому служила и проигрывателем фильмов, и запускала игры с PS1.'],
'PSP.jpg':['sony','Первая портативная консоль Sony с широким экраном. Игры и фильмы выпускались на дисках UMD.'],
'PS3.png':['sony','Отличалась сложным процессором Cell и встроенным приводом Blu-ray. Сетевой сервис PlayStation Network был бесплатным для игры по сети.'],
'PSP-VITA.jpg':['sony','Преемник PSP с двумя стиками, сенсорным экраном и задней сенсорной панелью.'],
'PS4.jpg':['sony','Архитектура, близкая к ПК, упростила разработку. На геймпаде DualShock 4 появились сенсорная панель и кнопка Share.'],
'PS5.jpg':['sony','Быстрый SSD заметно сокращает загрузки. Геймпад DualSense получил тактильную отдачу и адаптивные триггеры.'],
'xbox_original.jpg':['xbox','Название связано с набором технологий DirectX. Жёсткий диск позволял сохранять игры без карт памяти.'],
'xbox_360.jpg':['xbox','Вышла раньше PS3 и укрепила позиции Microsoft. Ввела достижения и развила Xbox Live, позже получила сенсор движений Kinect.'],
'xbox_one.png':['xbox','Задумывалась как центр домашних развлечений и сначала продавалась вместе с Kinect. Позже вышли модели One S и One X.'],
'xbox_series_x.jpg':['xbox','Старшая модель поколения: рассчитана на 4K, оснащена SSD и дисководом. Функция Quick Resume быстро возвращает в игру.'],
'xbox_series_s.jpg':['xbox','Младшая, более доступная модель без дисковода, рассчитанная на меньшее разрешение. Игры устанавливаются в цифровом виде.']
};
import details from './details.js';
const file = img => img?.getAttribute('src');
const full = document.getElementById('detail');

if (full) {
    const id = new URLSearchParams(location.search).get('id');
    const show = async () => {
        const [brand, text] = info[id];
        const page = new DOMParser().parseFromString(await (await fetch(brand + '.html')).text(), 'text/html');
        const card = [...page.querySelectorAll('.console')].find(c => file(c.querySelector('img')) === id);
        const title = card.querySelector('h2, h3').textContent;
        document.title = title + ' — Мир игровых консолей';
        full.innerHTML = card.innerHTML + '<h3>🎯 Коротко о главном</h3><p></p><a class="back-link" href="' + brand + '.html">← Ко всем моделям</a>';
        full.querySelector('h3:last-of-type + p').textContent = text;
        const [, cpu, ram, gpu, arch, story, ...facts] = details.find(d => d[0] === id);
        const specs = [['Процессор', cpu], ['Память', ram], ['Графика', gpu], ['Архитектура', arch]];
        full.querySelector('.back-link:last-child').insertAdjacentHTML('beforebegin',
            '<h3>📜 История создания</h3><p>' + story + '</p>' +
            '<h3>⚙️ Мощность и архитектура</h3><div class="grid">' +
            specs.map(([k, v]) => '<div class="info-box"><strong>' + k + '</strong><br>' + v + '</div>').join('') +
            '</div><h3>💡 Интересные факты</h3><ul>' + facts.map(f => '<li>' + f + '</li>').join('') + '</ul>');
    };
    show().catch(() => full.textContent = 'Не удалось открыть описание консоли.');
} else {
    document.querySelectorAll('.console').forEach(card => {
        const id = file(card.querySelector('img'));
        if (!info[id]) return;
        const url = 'console.html?id=' + encodeURIComponent(id);
        card.insertAdjacentHTML('beforeend', `<a class="back-link" href="${url}">Подробнее →</a>`);
        card.style.cursor = 'pointer';
        card.addEventListener('click', e => { if (!e.target.closest('a, button')) location.href = url; });
    });
}
