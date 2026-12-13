// КАТАЛОГ ATELIER. Один блок { ... }, — один комплект.
// gender: men, women, any. style и weather принимают строку или список.
// deepFrost ≤ −15, frost −14…−5, cold −4…+4, cool +5…+12, mild +13…+18, warm +19…+22, hot ≥ +23.
// streetwear, oldmoney, clean, casual, sport, y2k, stockholm, luxury, dark.
// В items можно писать просто точное название в кавычках.
// { name: "Описание", like: "Модель" } — модель для сравнения, не идентификация вещи.
// (серый или чёрный) — варианты. Первый вариант используется по умолчанию.
// Номера соответствуют сводке. Обувь и отдельные слои в неполных образах подобраны дополнительно.
window.referenceLooks = [
  // 1
  {
    gender: "men",
    weather: ["mild"],
    style: ["streetwear", "y2k", "sport", "casual", "stockholm"],
    items: [
      { name: "Молочный свитшот на молнии с тёмно-синими вставками", like: "Martine Rose" },
      { name: "Чёрные брюки-трубы", like: "Bershka Super Baggy" },
      "Белые низкие кеды",
    ],
  },
  // 2
  {
    gender: "men",
    weather: ["cold"],
    style: ["streetwear", "sport", "casual", "luxury"],
    items: [
      { name: "Красный глянцевый пуховик с капюшоном", like: "Moncler Maya Hooded Short Down Jacket" },
      { name: "Серый хенли в рубчик", like: "COS" },
      { name: "Серые свободные джоггеры", like: "Fear of God Essentials" },
      { name: "Бело-серые кроссовки", like: "New Balance 530" },
    ],
  },
  // 3
  {
    gender: "men",
    weather: ["cold", "cool"],
    style: ["oldmoney", "casual", "clean", "stockholm"],
    items: [
      { name: "Коричневая куртка с меховым воротником и накладными карманами", like: "Carhartt WIP" },
      { name: "Чёрная рубашка в тонкую полоску", like: "Massimo Dutti" },
      { name: "Бежевые брюки с двойными защипами", like: "COS" },
      { name: "Песочные ботинки Timberland из нубука", like: "Timberland 6-Inch Premium Waterproof Boot" },
    ],
  },
  // 4
  {
    gender: "men",
    weather: ["cold"],
    style: ["oldmoney", "casual", "clean", "stockholm"],
    items: [
      { name: "Чёрная стёганая куртка с молочным воротником", like: "Massimo Dutti" },
      { name: "Кремовый свитер с косами", like: "Polo Ralph Lauren" },
      { name: "Прямые джинсы индиго", like: "Levi's 501" },
      { name: "Тёмно-коричневые замшевые челси", like: "Massimo Dutti" },
    ],
  },
  // 5
  {
    gender: "men",
    weather: ["cool"],
    style: ["clean", "casual", "stockholm", "oldmoney"],
    items: [
      { name: "Шоколадный утеплённый бомбер", like: "Zara Man" },
      { name: "Бежевый джемпер на короткой молнии", like: "Polo Ralph Lauren" },
      { name: "Графитовые свободные джинсы", like: "Levi's 550" },
      "Белые кожаные кеды",
    ],
  },
  // 6
  {
    gender: "men",
    weather: ["cold"],
    style: ["oldmoney", "clean", "luxury", "stockholm", "dark"],
    items: [
      { name: "Глянцевый чёрный пуховик с капюшоном", like: "Moncler Maya" },
      { name: "Чёрная водолазка в рубчик", like: "UNIQLO" },
      { name: "Графитовые брюки с защипами", like: "COS" },
      { name: "Кожаные челси на массивной подошве", like: "Dr. Martens" },
    ],
  },
  // 7
  {
    gender: "men",
    weather: ["cold", "frost"],
    style: ["streetwear", "dark", "y2k"],
    items: [
      { name: "Чёрный пуховик с синими разводами", like: "Corteiz" },
      "Чёрная трикотажная балаклава",
      { name: "Чёрные багги с цветочной вышивкой", like: "Derschutze" },
      "Высокие чёрные зимние ботинки",
    ],
  },
  // 8
  {
    gender: "men",
    weather: ["cold"],
    style: ["streetwear", "y2k", "dark"],
    items: [
      { name: "Чёрный пуховик с красной клетчатой подкладкой", like: "Polo Ralph Lauren" },
      { name: "Чёрные багги с белой графикой", like: "Jaded London" },
      { name: "Массивные чёрно-белые кроссовки", like: "Nike Air Max Plus" },
    ],
  },
  // 9
  {
    gender: "men",
    weather: ["cold"],
    style: ["streetwear", "y2k", "sport"],
    items: [
      { name: "Чёрная куртка с опушкой на капюшоне и флагом США", like: "Polo Ralph Lauren" },
      { name: "Широкие камуфляжные карго с цепочкой", like: "Dime" },
      { name: "Белые кожаные кроссовки", like: "Nike Air Force 1 Low Triple White" },
    ],
  },
  // 10
  {
    gender: "men",
    weather: ["mild", "cool"],
    style: ["sport", "streetwear", "y2k"],
    items: [
      { name: "Белая ветровка с чёрными вставками", like: "Nike NOCTA" },
      { name: "Белые спортивные брюки с чёрным кантом", like: "Nike NOCTA" },
      { name: "Белые кроссовки с чёрной галочкой", like: "Nike Air Force 1 Low White Black" },
    ],
  },
  // 11
  {
    gender: "men",
    weather: ["cold"],
    style: ["streetwear", "y2k", "casual"],
    items: [
      { name: "Серый пуховик с фактурным рисунком", like: "Trapstar" },
      { name: "Серые багги с вышивкой дракона и цветов", like: "Derschutze" },
      { name: "Белые кроссовки", like: "Nike Air Force 1 Low Triple White" },
    ],
  },
  // 12
  {
    gender: "men",
    weather: ["cold"],
    style: ["streetwear", "y2k", "sport"],
    items: [
      { name: "Голубой пуховик с капюшоном", like: "Trapstar Irongate" },
      { name: "Белая зипка", like: "Polo Ralph Lauren Double-Knit Full-Zip Hoodie" },
      { name: "Голубые багги", like: "Polar Skate Co. Big Boy" },
      { name: "Белые кроссовки", like: "Nike Air Force 1 Low Triple White" },
      { name: "Шапка бини", like: "Mea Culpa" },
      { name: "Спортивный рюкзак", like: "Nike" },
    ],
  },
  // 13
  {
    gender: "men",
    weather: ["cold", "frost"],
    style: ["streetwear", "dark", "casual", "stockholm"],
    items: [
      { name: "Матовый чёрный пуховик с высоким воротом и капюшоном", like: "The North Face" },
      { name: "Плотные широкие чёрные брюки", like: "Bershka" },
      "Чёрные утеплённые ботинки с протектором",
    ],
  },
  // 14
  {
    gender: "men",
    weather: ["cool"],
    style: ["streetwear", "dark", "y2k"],
    items: [
      { name: "Белая бини с принтом лица", like: "Roblox Man Face" },
      { name: "Чёрная куртка с серой меховой отделкой", like: "Hysteric Glamour" },
      { name: "Белая футболка", like: "UNIQLO U" },
      "Чёрные прямые вельветовые брюки",
      { name: "Ремень с крупной пряжкой", like: "B.B. Simon" },
      { name: "Чёрные кеды с белым мысом", like: "Converse Chuck 70" },
    ],
  },
  // 15
  {
    gender: "men",
    weather: ["cold"],
    style: ["streetwear", "dark", "casual", "sport"],
    items: [
      { name: "Чёрный короткий пуховик со стойкой", like: "The North Face 1996 Retro Nuptse" },
      { name: "Графитовые багги", like: "Polar Skate Co. Big Boy" },
      { name: "Чёрные кроссовки", like: "Nike Air Force 1 Low Triple Black" },
    ],
  },
  // 16
  {
    gender: "men",
    weather: ["cold"],
    style: ["dark", "streetwear", "luxury", "y2k"],
    items: [
      { name: "Чёрный пуховик с клетчатым капюшоном", like: "Burberry Check Hood Down Puffer Jacket" },
      { name: "Чёрная зипка", like: "Polo Ralph Lauren Double-Knit Full-Zip Hoodie" },
      "Белая футболка",
      { name: "Чёрные джинсы клёш с нашитыми крестами", like: "Chrome Hearts" },
      { name: "Чёрные кроссовки", like: "Nike Air Force 1 Low World Tour Black" },
    ],
  },
  // 17
  {
    gender: "men",
    weather: ["cold", "frost"],
    style: ["streetwear", "casual", "dark"],
    items: [
      { name: "Матовый чёрный пуховик с капюшоном", like: "Zara Man" },
      { name: "Чёрная футболка", like: "Polo Ralph Lauren" },
      { name: "Широкие джинсы из плотного сырого денима", like: "Acne Studios" },
      { name: "Рыжие ботинки из нубука", like: "Timberland 6-Inch Premium Waterproof Boot" },
    ],
  },
  // 18
  {
    gender: "men",
    weather: ["cold"],
    style: ["streetwear", "dark", "luxury", "y2k"],
    items: [
      { name: "Чёрный пуховик", like: "Polo Ralph Lauren Gorham Down Jacket" },
      { name: "Чёрный жаккардовый джемпер с монограммой", like: "Louis Vuitton" },
      { name: "Графитовые багги с потёртостями", like: "Acne Studios" },
      { name: "Чёрно-белые кроссовки", like: "Dior B30" },
      { name: "Бини с монограммой", like: "Louis Vuitton" },
      { name: "Ремень", like: "Gucci" },
      { name: "Рюкзак", like: "Nike" },
    ],
  },
  // 19
  {
    gender: "men",
    weather: ["mild", "cool"],
    style: ["streetwear", "y2k", "sport", "casual", "dark"],
    items: [
      { name: "Чёрная ветровка с жёлтой вышивкой", like: "Polo Ralph Lauren Big Pony" },
      { name: "Чёрная футболка", like: "UNIQLO U" },
      { name: "Чёрные джинсы super baggy", like: "Bershka" },
      "Белые низкие кеды",
    ],
  },
  // 20
  {
    gender: "men",
    weather: ["mild", "cool"],
    style: ["oldmoney", "clean", "casual", "stockholm"],
    items: [
      { name: "Тёмно-синий свитер с косами", like: "Polo Ralph Lauren" },
      "Голубая рубашка оксфорд Polo Ralph Lauren",
      { name: "Прямые светлые джинсы", like: "Levi's 501" },
      { name: "Тёмно-синие замшевые кеды adidas", like: "adidas Handball Spezial Collegiate Navy / Clear Sky / Gum" },
    ],
  },
  // 21
  {
    gender: "men",
    weather: ["mild", "cool"],
    style: ["oldmoney", "clean", "casual", "stockholm"],
    items: [
      { name: "Тёмно-синий джемпер Polo Ralph Lauren на короткой молнии", like: "Polo Ralph Lauren Estate-Rib Quarter-Zip Pullover" },
      "Белая футболка",
      { name: "Прямые серые джинсы", like: "Levi's 501" },
      { name: "Белые кроссовки New Balance", like: "New Balance 550 White Grey" },
    ],
  },
  // 22
  {
    gender: "men",
    weather: ["mild", "cool"],
    style: ["clean", "stockholm", "casual", "oldmoney"],
    items: [
      "Оливковый джемпер COS с круглым воротом",
      { name: "Прямые графитовые джинсы", like: "Acne Studios 1996" },
      { name: "Оливковые замшевые кеды со звездой", like: "Golden Goose Super-Star" },
    ],
  },
  // 23
  {
    gender: "men",
    weather: ["cool", "mild"],
    style: ["oldmoney", "casual", "clean", "stockholm"],
    items: [
      { name: "Оливковый стёганый жилет с накладным карманом", like: "Barbour" },
      { name: "Бежевый джемпер на короткой молнии", like: "Massimo Dutti" },
      { name: "Голубая рубашка оксфорд", like: "Polo Ralph Lauren" },
      { name: "Прямые светло-голубые джинсы", like: "Levi's 501" },
      { name: "Зелёные замшевые кеды adidas", like: "adidas Handball Spezial Green" },
    ],
  },
  // 24
  {
    gender: "men",
    weather: ["mild"],
    style: ["oldmoney", "clean", "casual", "stockholm"],
    items: [
      { name: "Серый меланжевый джемпер", like: "Polo Ralph Lauren Cotton Crewneck Sweater" },
      { name: "Прямые синие джинсы", like: "Levi's 501" },
      { name: "Молочные кроссовки с синими полосками", like: "Onitsuka Tiger Mexico 66 Birch Peacoat" },
    ],
  },
  // 25
  {
    gender: "men",
    weather: ["cool", "mild"],
    style: ["oldmoney", "casual", "clean", "sport"],
    items: [
      { name: "Молочный флисовый жилет", like: "Patagonia Classic Retro-X Vest" },
      { name: "Ярко-синяя рубашка оксфорд", like: "Polo Ralph Lauren" },
      { name: "Прямые синие джинсы", like: "Levi's 501" },
      { name: "Белые кожаные кеды с тёмными вставками", like: "Golden Goose Ball Star" },
    ],
  },
  // 26
  {
    gender: "men",
    weather: ["mild"],
    style: ["clean", "stockholm", "oldmoney", "casual"],
    items: [
      { name: "Тёмно-оливковое вязаное поло", like: "Our Legacy" },
      { name: "Прямые джинсы индиго", like: "Acne Studios" },
      { name: "Синие замшевые кеды", like: "adidas Handball Spezial Navy" },
    ],
  },
  // 27
  {
    gender: "men",
    weather: ["cold"],
    style: ["streetwear", "sport", "casual", "y2k"],
    items: [
      { name: "Серебристый пуховик с мраморным принтом", like: "Mertra" },
      { name: "Серая зипка", like: "Polo Ralph Lauren" },
      { name: "Серые широкие спортивные брюки", like: "Polo Ralph Lauren" },
      { name: "Чёрно-белые кеды с брызгами краски", like: "Maison Margiela Replica" },
    ],
  },
  // 28
  {
    gender: "men",
    weather: ["cold"],
    style: ["oldmoney", "luxury", "stockholm", "clean", "casual"],
    items: [
      { name: "Тёмно-оливковый глянцевый пуховик", like: "Burberry Detachable-Sleeve Hooded Puffer Jacket" },
      { name: "Кремовый джемпер на короткой молнии", like: "Polo Ralph Lauren" },
      { name: "Графитовые брюки со складками", like: "COS" },
      { name: "Чёрные замшевые кеды на каучуковой подошве", like: "Maison Margiela Replica" },
    ],
  },
  // 29
  {
    gender: "men",
    weather: ["cold"],
    style: ["streetwear", "dark", "y2k", "sport"],
    items: [
      { name: "Чёрный глянцевый пуховик с флажком", like: "Tommy Hilfiger" },
      { name: "Чёрные прямые джинсы", like: "Dime Classic Denim Pants" },
      { name: "Чёрные кроссовки с рельефным задником", like: "Air Jordan 3 Retro Black Cat" },
      "Чёрная бини The North Face",
      "Чёрная сумка-боулинг с принтом клоунов",
    ],
  },
  // 30
  {
    gender: "men",
    weather: ["cold"],
    style: ["streetwear", "sport", "dark", "y2k"],
    items: [
      { name: "Чёрный пуховик с геометрической прострочкой", like: "Mertra" },
      { name: "Светло-серые спортивные брюки с боковой надписью", like: "Corteiz Alcatraz" },
      { name: "Чёрные обтекаемые кроссовки", like: "Nike NOCTA Hot Step Air Terra" },
      { name: "Чёрные перчатки с белым рисунком", like: "Corteiz" },
    ],
  },
  // 31
  {
    gender: "men",
    weather: ["mild", "cool"],
    style: ["streetwear", "dark", "luxury", "y2k"],
    items: [
      { name: "Чёрный лонгслив с белой графикой на рукавах", like: "Chrome Hearts Horseshoe" },
      { name: "Чёрные джоггеры с орнаментом", like: "Chrome Hearts" },
      { name: "Чёрно-серые кроссовки с красными деталями", like: "Air Jordan 3 Retro Black Cement" },
      { name: "Чёрная бини с нашивкой", like: "Acne Studios Pansy" },
    ],
  },
  // 32
  {
    gender: "men",
    weather: ["mild", "cool"],
    style: ["clean", "stockholm", "oldmoney", "casual"],
    items: [
      { name: "Бордовый джемпер в рубчик на короткой молнии", like: "COS" },
      "Белая футболка",
      { name: "Серые прямые джинсы", like: "Levi's 501" },
      "Белые кожаные кеды",
    ],
  },
  // 33
  {
    gender: "men",
    weather: ["cool"],
    style: ["casual", "clean", "stockholm", "oldmoney"],
    items: [
      { name: "Матовый чёрный дутый жилет", like: "UNIQLO" },
      { name: "Чёрный свитер с косами", like: "Polo Ralph Lauren" },
      "Белая футболка",
      { name: "Прямые серые джинсы", like: "Levi's 501" },
      { name: "Чёрные кеды", like: "adidas Samba OG Black Gum" },
    ],
  },
  // 34
  {
    gender: "men",
    weather: ["mild", "cool"],
    style: ["oldmoney", "clean", "stockholm", "casual"],
    items: [
      { name: "Тёмно-синий джемпер в рубчик на короткой молнии", like: "Massimo Dutti" },
      "Белая футболка",
      { name: "Светло-голубые прямые джинсы", like: "Levi's 501" },
      "Белые кожаные кеды",
    ],
  },
  // 35
  {
    gender: "women",
    weather: ["cold"],
    style: ["streetwear", "y2k", "dark", "casual"],
    items: [
      { name: "Объёмный графитовый пуховик с высокой стойкой", like: "Lime" },
      { name: "Чёрный лонгслив", like: "UNIQLO" },
      { name: "Серые камуфляжные багги", like: "Bershka" },
      "Чёрные ботинки на рельефной подошве",
    ],
  },
  // 36
  {
    gender: "women",
    weather: ["cool", "cold"],
    style: ["stockholm", "clean", "casual", "oldmoney"],
    items: [
      { name: "Шоколадный кожаный бомбер", like: "Mango" },
      { name: "Шарф Acne Studios в крупную клетку", like: "Acne Studios Vally" },
      { name: "Белые широкие джинсы", like: "COS" },
      { name: "Рыжие ботинки на платформе", like: "UGG Classic Ultra Mini Platform Chestnut" },
      { name: "Коричневая замшевая сумка-хобо", like: "COS" },
      { name: "Очки в тёмной оправе", like: "Celine" },
    ],
  },
  // 37
  {
    gender: "women",
    weather: ["mild"],
    style: ["oldmoney", "luxury", "clean"],
    items: [
      "Молочный полушубок Zara с широким воротником",
      { name: "Чёрный лонгслив на одно плечо", like: "Skims" },
      { name: "Синие джинсы клёш", like: "Levi's Ribcage Bell" },
      { name: "Чёрные слингбэки с бантиками", like: "Miu Miu" },
      { name: "Чёрная сумка с застёжкой YSL", like: "Saint Laurent Le 5 à 7" },
      "Золотистые серьги-кольца",
      "Чёрный ремень с золотистой пряжкой",
    ],
  },
  // 38
  {
    gender: "women",
    weather: ["cool"],
    style: ["streetwear", "stockholm", "casual", "y2k"],
    items: [
      { name: "Чёрный короткий пуховик", like: "The North Face 1996 Retro Nuptse" },
      { name: "Белый объёмный шарф с бахромой", like: "Acne Studios" },
      { name: "Серо-голубые джинсы barrel", like: "Bershka" },
      { name: "Леопардовые кеды с откидным язычком", like: "adidas Samba" },
      { name: "Коричневая сумка-хобо", like: "Mango" },
      "Очки-авиаторы",
    ],
  },
  // 39
  {
    gender: "women",
    weather: ["cool"],
    style: ["oldmoney", "luxury", "clean", "casual"],
    items: [
      { name: "Шоколадная кожаная куртка с клапанами", like: "Mango" },
      { name: "Чёрный топ без рукавов", like: "COS" },
      { name: "Чёрная мини-юбка", like: "Zara" },
      { name: "Высокие коричневые сапоги", like: "Massimo Dutti" },
      "Молочные гетры",
      { name: "Белая стёганая сумка с эмблемой Chanel", like: "Chanel Coco Handle" },
      "Золотистые серьги",
    ],
  },
  // 40
  {
    gender: "women",
    weather: ["cool"],
    style: ["oldmoney", "luxury", "stockholm", "dark"],
    items: [
      { name: "Шоколадная шуба с объёмным ворсом", like: "Stand Studio" },
      { name: "Чёрные кожаные мини-шорты", like: "Zara" },
      { name: "Тёмно-коричневые сапоги-трубы", like: "Toteme" },
      "Кепи в клетку",
      { name: "Бордовая сумка с короткими ручками", like: "Miu Miu" },
      "Чёрные перчатки",
    ],
  },
  // 41
  {
    gender: "women",
    weather: ["cool"],
    style: ["streetwear", "y2k", "sport", "luxury"],
    items: [
      { name: "Меховая куртка с капюшоном", like: "Bershka" },
      { name: "Светло-серые широкие спортивные брюки", like: "Nike" },
      { name: "Бежевые массивные кроссовки", like: "adidas Yeezy 500" },
      { name: "Камуфляжная кепка Supreme", like: "Supreme Camp Cap" },
      { name: "Цилиндрическая сумка с монограммой", like: "Louis Vuitton Papillon" },
    ],
  },
  // 42
  {
    gender: "women",
    weather: ["cold", "cool"],
    style: ["stockholm", "clean", "casual", "oldmoney"],
    items: [
      { name: "Шоколадная дублёнка-авиатор с молочной отделкой", like: "Zara" },
      { name: "Чёрная водолазка", like: "UNIQLO" },
      { name: "Широкие джинсы индиго", like: "COS" },
      "Чёрный кожаный ремень",
      "Чёрные ботинки на толстой подошве",
    ],
  },
  // 43
  {
    gender: "women",
    weather: ["mild"],
    style: ["stockholm", "clean", "casual"],
    items: [
      { name: "Серый пушистый джемпер до пояса", like: "COS" },
      "Белая футболка навыпуск",
      { name: "Голубые прямые джинсы", like: "Levi's 501" },
      { name: "Серые кеды с белыми шнурками", like: "adidas Campus 00s Grey White" },
      { name: "Чёрный шопер", like: "COS" },
      "Чёрные накладные наушники",
    ],
  },
  // 44
  {
    gender: "women",
    weather: ["cold"],
    style: ["stockholm", "clean", "casual", "dark"],
    items: [
      { name: "Чёрный пуховик The North Face", like: "The North Face 1996 Retro Nuptse" },
      { name: "Молочный пушистый шарф", like: "Acne Studios" },
      { name: "Чёрные широкие брюки", like: "COS" },
      { name: "Короткие рыжие ботинки", like: "UGG Classic Ultra Mini Chestnut" },
      { name: "Чёрная объёмная сумка", like: "COS Quilted Oversized Bag" },
    ],
  },
  // 45
  {
    gender: "women",
    weather: ["mild"],
    style: ["clean", "casual", "stockholm", "oldmoney"],
    items: [
      { name: "Розовый кардиган с круглым воротом", like: "COS" },
      { name: "Белый топ", like: "UNIQLO" },
      { name: "Широкие джинсы индиго с отворотами", like: "Zara" },
      "Белые низкие кеды",
    ],
  },
  // 46
  {
    gender: "women",
    weather: ["mild"],
    style: ["stockholm", "clean", "casual"],
    items: [
      { name: "Серый кардиган на кнопках", like: "Arket" },
      "Белая футболка",
      { name: "Чёрные широкие брюки", like: "COS" },
      { name: "Белые кеды с голубыми деталями", like: "adidas Samba OG White Halo Blue" },
      "Чёрный шопер",
    ],
  },
  // 47
  {
    gender: "women",
    weather: ["cool"],
    style: ["streetwear", "stockholm", "casual", "y2k"],
    items: [
      { name: "Светло-серое худи оверсайз", like: "Fear of God Essentials" },
      { name: "Шарф в оливковую клетку", like: "Acne Studios" },
      { name: "Светло-голубые багги", like: "Bershka" },
      { name: "Рыжие замшевые тапочки", like: "UGG Tasman" },
      { name: "Чёрная сумка-хобо", like: "COS" },
    ],
  },
  // 48
  {
    gender: "women",
    weather: ["cool", "cold"],
    style: ["stockholm", "clean", "oldmoney", "casual"],
    items: [
      { name: "Тёмное двубортное полупальто", like: "Toteme" },
      { name: "Белый свитер с высоким горлом", like: "COS" },
      { name: "Голубой клетчатый шарф", like: "Acne Studios" },
      { name: "Синие прямые джинсы", like: "Levi's 501" },
      { name: "Короткие коричневые ботинки", like: "UGG Classic Ultra Mini Dark Brown" },
      "Коричневая сумка на плечо",
    ],
  },
  // 49
  {
    gender: "women",
    weather: ["cool"],
    style: ["streetwear", "y2k", "casual", "stockholm"],
    items: [
      { name: "Чёрная косуха из состаренной кожи", like: "Acne Studios" },
      { name: "Серое худи", like: "H&M" },
      { name: "Широкие синие джинсы", like: "Bershka" },
      "Серая трикотажная повязка",
      { name: "Сумка с пряжками", like: "Miu Miu" },
      "Чёрные кожаные ботинки",
    ],
  },
  // 50
  {
    gender: "women",
    weather: ["mild"],
    style: ["streetwear", "sport", "y2k", "casual"],
    items: [
      { name: "Красная олимпийка adidas с белыми полосами", like: "adidas Originals Firebird Track Top Red" },
      { name: "Серые варёные багги", like: "Jaded London" },
      { name: "Красные низкие кеды Puma", like: "Puma Speedcat" },
    ],
  },
  // 51
  {
    gender: "women",
    weather: ["warm", "hot"],
    style: ["oldmoney", "clean", "luxury"],
    items: [
      { name: "Молочный топ с баской", like: "Zara" },
      { name: "Чёрные брюки с лёгким клёшем", like: "Mango" },
      { name: "Чёрная сумка-багет", like: "Saint Laurent" },
      "Чёрные балетки с узким мысом",
    ],
  },
  // 52
  {
    gender: "women",
    weather: ["mild"],
    style: ["clean", "stockholm", "casual", "oldmoney"],
    items: [
      { name: "Молочный свитер оверсайз", like: "COS" },
      { name: "Чёрная мини-юбка плиссе", like: "Miu Miu" },
      { name: "Чёрные кожаные сапоги-трубы", like: "Zara" },
    ],
  },
  // 53
  {
    gender: "women",
    weather: ["warm", "hot"],
    style: ["clean", "casual", "streetwear", "stockholm"],
    items: [
      { name: "Белая свободная футболка с принтом ROMA", like: "Brandy Melville" },
      { name: "Тёмно-синяя прямая мини-юбка", like: "Zara" },
      { name: "Белые кеды", like: "adidas Samba OG White Black" },
      { name: "Белые носки", like: "Nike" },
      { name: "Чёрная сумка", like: "Coach" },
      { name: "Тёмные очки", like: "Celine" },
    ],
  },
  // 54
  {
    gender: "women",
    weather: ["warm", "mild"],
    style: ["clean", "casual", "y2k"],
    items: [
      { name: "Белый кардиган в рубчик на завязках", like: "Brandy Melville" },
      { name: "Светло-голубые широкие джинсы", like: "Bershka" },
      "Белые кожаные кеды",
      { name: "Розовая мини-сумка", like: "Coach" },
    ],
  },
  // 55
  {
    gender: "women",
    weather: ["mild", "warm"],
    style: ["clean", "casual", "oldmoney"],
    items: [
      { name: "Сиреневый кардиган свободной вязки", like: "H&M" },
      { name: "Белый топ-бюстье с шитьём", like: "Brandy Melville" },
      { name: "Синие прямые джинсы с отворотами", like: "Zara" },
      { name: "Рыже-коричневый шопер", like: "Longchamp Le Pliage" },
      "Белые низкие кеды",
    ],
  },
  // 56
  {
    gender: "women",
    weather: ["mild"],
    style: ["clean", "casual", "y2k"],
    items: [
      { name: "Розовый свитер крупной вязки", like: "Acne Studios" },
      "Молочные шорты под длинный свитер",
      { name: "Короткие рыжие ботинки на платформе", like: "UGG Classic Ultra Mini Platform Chestnut" },
      "Белые вязаные гетры",
    ],
  },
  // 57
  {
    gender: "women",
    weather: ["cool", "cold"],
    style: ["stockholm", "clean", "casual", "oldmoney"],
    items: [
      { name: "Молочное шерстяное полупальто", like: "Toteme" },
      { name: "Молочный шарф с бахромой", like: "COS" },
      { name: "Тёмно-синие джинсы клёш", like: "Levi's" },
      { name: "Чёрный шопер", like: "COS" },
      "Чёрные кожаные ботинки",
    ],
  },
  // 58
  {
    gender: "women",
    weather: ["cool", "mild"],
    style: ["stockholm", "clean", "casual", "y2k"],
    items: [
      { name: "Молочная куртка с поясом", like: "Massimo Dutti" },
      { name: "Голубые джинсы клёш", like: "Bershka" },
      "Молочная повязка",
      { name: "Сумка в клетку", like: "Burberry" },
      "Светлые ботильоны",
    ],
  },
  // 59
  {
    gender: "women",
    weather: ["mild"],
    style: ["stockholm", "y2k", "clean", "casual"],
    items: [
      { name: "Розовый короткий кардиган с меховой отделкой", like: "Blumarine" },
      { name: "Бежевая мини-юбка плиссе", like: "Miu Miu" },
      { name: "Бежевые замшевые сапоги-трубы", like: "Mango" },
      { name: "Бежевая сумка", like: "Miu Miu" },
    ],
  },
  // 60
  {
    gender: "women",
    weather: ["mild"],
    style: ["stockholm", "oldmoney", "clean", "casual"],
    items: [
      { name: "Молочный укороченный джемпер", like: "COS" },
      { name: "Мини-юбка в коричневую клетку", like: "Miu Miu" },
      { name: "Бежевые высокие замшевые сапоги", like: "Zara" },
      "Белые гетры",
    ],
  },
  // 61
  {
    gender: "women",
    weather: ["warm", "hot"],
    style: ["oldmoney", "clean", "luxury", "casual"],
    items: [
      { name: "Чёрное трикотажное поло", like: "Ralph Lauren" },
      { name: "Белые прямые джинсы", like: "Levi's 501" },
      { name: "Чёрный ремень с золотистой пряжкой", like: "Hermès" },
      "Чёрные лоферы",
    ],
  },
  // 62
  {
    gender: "women",
    weather: ["warm", "mild"],
    style: ["oldmoney", "clean", "luxury"],
    items: [
      { name: "Чёрное поло с коротким рукавом", like: "Massimo Dutti" },
      { name: "Молочные палаццо", like: "Massimo Dutti" },
      { name: "Чёрный клатч", like: "Saint Laurent" },
      "Чёрные кожаные балетки",
    ],
  },
  // 63
  {
    gender: "women",
    weather: ["hot", "warm"],
    style: ["oldmoney", "clean", "luxury"],
    items: [
      { name: "Шоколадный топ без рукавов", like: "COS" },
      { name: "Белые костюмные шорты", like: "Zara" },
      { name: "Коричневая сумка-ведро", like: "Hermès Picotin" },
      "Коричневые сандалии",
    ],
  },
  // 64
  {
    gender: "women",
    weather: ["warm", "hot"],
    style: ["oldmoney", "luxury", "clean"],
    items: [
      { name: "Молочное мини-платье с чёрным кантом", like: "Chanel" },
      { name: "Двухцветные слингбэки", like: "Chanel Slingbacks" },
      { name: "Белая мини-сумка", like: "Jacquemus" },
      { name: "Тёмные очки", like: "Celine" },
    ],
  },
  // 65
  {
    gender: "women",
    weather: ["mild", "cool"],
    style: ["clean", "casual", "stockholm", "oldmoney"],
    items: [
      { name: "Бежевый укороченный тренч", like: "Mango" },
      "Белая футболка",
      { name: "Прямые синие джинсы", like: "Levi's 501" },
      { name: "Мини-сумка", like: "Longchamp Le Pliage" },
      "Белые кожаные кеды",
    ],
  },
  // 66
  {
    gender: "women",
    weather: ["mild"],
    style: ["clean", "oldmoney", "casual"],
    items: [
      { name: "Молочный твидовый жакет с золотистыми пуговицами", like: "Zara" },
      { name: "Белый топ", like: "UNIQLO" },
      { name: "Светло-серые джинсы", like: "Acne Studios" },
      { name: "Мягкая молочная сумка", like: "Miu Miu" },
      "Молочные балетки",
    ],
  },
  // 67
  {
    gender: "women",
    weather: ["warm", "hot"],
    style: ["clean", "oldmoney", "casual"],
    items: [
      { name: "Укороченный белый жакет с коротким рукавом", like: "Zara" },
      { name: "Белый топ", like: "Skims" },
      { name: "Прямые светло-голубые джинсы", like: "Levi's 501" },
      "Белые кеды",
    ],
  },
  // 68
  {
    gender: "women",
    weather: ["cool", "cold"],
    style: ["clean", "stockholm", "oldmoney"],
    items: [
      { name: "Длинное молочное шерстяное пальто", like: "Mango" },
      { name: "Белый лонгслив", like: "Skims" },
      { name: "Серые варёные джинсы клёш", like: "Bershka" },
      "Кожаные ботильоны",
    ],
  },
  // 69
  {
    gender: "women",
    weather: ["mild"],
    style: ["streetwear", "casual", "sport", "y2k"],
    items: [
      { name: "Винный облегающий лонгслив", like: "Skims" },
      { name: "Светло-серые широкие спортивные брюки", like: "Brandy Melville" },
      { name: "Красные замшевые кеды", like: "Puma Speedcat" },
    ],
  },
  // 70
  {
    gender: "women",
    weather: ["mild"],
    style: ["clean", "stockholm", "casual", "streetwear"],
    items: [
      { name: "Чёрный приталенный лонгслив", like: "Skims" },
      { name: "Светло-голубые джинсы super baggy", like: "Bershka" },
      { name: "Светлые замшевые тапочки", like: "UGG Tasman" },
    ],
  },
  // 71
  {
    gender: "women",
    weather: ["mild", "warm"],
    style: ["clean", "stockholm", "casual", "oldmoney"],
    items: [
      { name: "Молочный лонгслив с квадратным вырезом", like: "Skims" },
      { name: "Графитовые широкие джинсы", like: "Levi's Ribcage" },
      "Белые низкие кеды",
      { name: "Светлая мини-сумка", like: "Coach" },
    ],
  },
  // 72
  {
    gender: "women",
    weather: ["mild", "warm"],
    style: ["clean", "casual", "stockholm"],
    items: [
      { name: "Белая укороченная зипка", like: "Brandy Melville" },
      { name: "Белый топ-бандо", like: "Skims" },
      { name: "Свободные брюки в голубую полоску", like: "Subdued" },
      { name: "Рыжие короткие ботинки", like: "UGG Classic Ultra Mini Chestnut" },
    ],
  },
  // 73
  {
    gender: "women",
    weather: ["mild"],
    style: ["clean", "casual", "sport"],
    items: [
      { name: "Нежно-розовый приталенный лонгслив", like: "Skims" },
      { name: "Молочные джоггеры", like: "Aritzia TNA" },
      { name: "Белые короткие ботинки", like: "UGG Classic Ultra Mini" },
    ],
  },
  // 74
  {
    gender: "women",
    weather: ["mild", "warm"],
    style: ["clean", "casual", "stockholm"],
    items: [
      { name: "Пушистый кардиган цвета тауп", like: "COS" },
      { name: "Белый кроп-топ", like: "Skims" },
      { name: "Молочные широкие брюки на шнурке", like: "Aritzia" },
      "Молочные низкие кеды",
    ],
  },
  // 75
  {
    gender: "women",
    weather: ["mild", "warm"],
    style: ["streetwear", "y2k", "dark"],
    items: [
      { name: "Графитовая укороченная зипка по фигуре", like: "I.AM.GIA" },
      "Белая майка",
      { name: "Вытертые сине-чёрные багги", like: "Jaded London" },
      { name: "Сумка с карманами", like: "Miu Miu" },
      "Ремень с овальной пряжкой",
      "Чёрные низкие кеды",
    ],
  },
  // 76
  {
    gender: "women",
    weather: ["warm", "mild"],
    style: ["streetwear", "y2k", "sport"],
    items: [
      { name: "Коричневое джерси оверсайз с номером 96", like: "Bershka" },
      { name: "Потёртые серо-голубые багги", like: "Diesel" },
      { name: "Песочные ботинки", like: "Timberland 6-Inch Boot" },
    ],
  },
  // 77
  {
    gender: "women",
    weather: ["hot", "warm"],
    style: ["streetwear", "y2k", "dark"],
    items: [
      { name: "Чёрный кроп-топ", like: "Brandy Melville" },
      { name: "Голубые багги на низкой посадке", like: "Jaded London" },
      "Ремень с люверсами",
      "Чёрные скейтерские кеды",
    ],
  },
  // 78
  {
    gender: "women",
    weather: ["hot", "warm"],
    style: ["streetwear", "y2k", "casual"],
    items: [
      { name: "Белая облегающая майка", like: "Skims" },
      { name: "Широкие джинсы с винтажной варкой", like: "Acne Studios" },
      "Белые кеды",
    ],
  },
  // 79
  {
    gender: "women",
    weather: ["warm", "hot"],
    style: ["oldmoney", "luxury", "clean"],
    items: [
      { name: "Облегающий трикотажный топ в тонкую разноцветную полоску", like: "Sandro" },
      { name: "Белые широкие джинсы", like: "COS" },
      { name: "Розовая стёганая мини-сумка", like: "Lady Dior" },
      { name: "Браслет с мотивом клевера", like: "Van Cleef & Arpels Alhambra" },
      "Светлые балетки",
    ],
  },
  // 80
  {
    gender: "women",
    weather: ["warm", "mild"],
    style: ["luxury", "oldmoney", "y2k"],
    items: [
      { name: "Голубая приталенная атласная рубашка", like: "Zara" },
      { name: "Светлые широкие джинсы", like: "Agolde" },
      { name: "Чёрные остроносые туфли", like: "Saint Laurent" },
      { name: "Чёрная микросумка с замком", like: "Hermès Mini Kelly" },
    ],
  },
  // 81
  {
    gender: "women",
    weather: ["hot", "warm"],
    style: ["oldmoney", "luxury", "clean"],
    items: [
      { name: "Бежевый топ-бюстье с фигурным вырезом", like: "House of CB" },
      { name: "Белые широкие джинсы", like: "Massimo Dutti" },
      { name: "Белая стёганая сумка с эмблемой Chanel", like: "Chanel Coco Handle" },
      { name: "Узкие чёрные очки", like: "Celine" },
      "Светлые босоножки",
    ],
  },
  // 82
  {
    gender: "women",
    weather: ["mild"],
    style: ["oldmoney", "luxury", "clean", "dark"],
    items: [
      { name: "Чёрное облегающее мини-платье с длинным рукавом", like: "Skims" },
      { name: "Чёрные полупрозрачные колготки", like: "Calzedonia" },
      { name: "Чёрные высокие сапоги-трубы", like: "Toteme" },
      { name: "Чёрная мини-сумка с короткой ручкой", like: "Hermès Kelly" },
    ],
  },
  // 83
  {
    gender: "women",
    weather: ["warm", "hot"],
    style: ["casual", "y2k"],
    items: [
      "Чёрная футболка baby tee",
      "Свободные серые джинсы с отворотами",
      "Низкие серые кеды",
    ],
  },
  // 84
  {
    gender: "women",
    weather: ["mild", "cool"],
    style: ["stockholm", "dark"],
    items: [
      "Тёмно-серый свитер в рубчик",
      "Чёрные широкие джинсы",
      "Чёрные кожаные ботинки",
    ],
  },
  // 85
  {
    gender: "women",
    weather: ["mild", "cool"],
    style: ["casual", "sport"],
    items: [
      { name: "Серая зипка свободного кроя", like: "Brandy Melville" },
      "Белая футболка",
      { name: "Серые широкие спортивные брюки", like: "Brandy Melville" },
      "Белые кроссовки",
    ],
  },
  // 86
  {
    gender: "women",
    weather: ["warm", "mild"],
    style: ["streetwear", "sport"],
    items: [
      "Белая футболка оверсайз",
      { name: "Чёрные брюки adidas с тремя полосками", like: "adidas Firebird" },
      "Белые низкие кеды",
    ],
  },
  // 87
  {
    gender: "women",
    weather: ["cool", "mild"],
    style: ["oldmoney", "luxury"],
    items: [
      { name: "Укороченный бежевый тренч с поясом", like: "Burberry" },
      "Чёрные мини-шорты",
      "Полупрозрачные чёрные колготки",
      "Высокие чёрные сапоги",
      "Чёрные перчатки",
      "Чёрный клатч",
      "Часы на металлическом браслете",
    ],
  },
  // 88
  {
    gender: "men",
    weather: ["mild"],
    style: ["clean", "stockholm", "casual", "oldmoney"],
    items: [
      { name: "Свитер в рубчик на короткой молнии (серый или тёмно-синий или чёрный)", like: "H&M Rib-Knit Half Zip Sweater" },
      "Белая футболка",
      { name: "Чёрные брюки-трубы", like: "Bershka Super Baggy Tailored Trousers" },
      { name: "Белые кеды", like: "Novesta Star Master 10 White" },
    ],
  },
  // 89
  {
    gender: "men",
    weather: ["cool"],
    style: ["streetwear", "dark"],
    items: [
      { name: "Графитовая укороченная зипка boxy fit", like: "REIZI" },
      { name: "Чёрные брюки-баллоны", like: "Zara Man Balloon Fit Trousers" },
      { name: "Чёрные дерби на толстой подошве", like: "Dr. Martens 1461 Plain Welt" },
      "Белая базовая футболка",
    ],
  },
  // Отдельные зимние адаптации для улицы.
  {
    "gender": "men",
    "weather": "frost",
    "style": [
      "streetwear",
      "y2k",
      "sport"
    ],
    "items": [
      "Синий пуховик с высоким воротом",
      "Белая зипка Polo Ralph Lauren Double-Knit Full-Zip Hoodie",
      "Голубые багги из плотного денима",
      "Утеплённые песочные ботинки из нубука",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "men",
    "weather": "deepFrost",
    "style": [
      "streetwear",
      "y2k",
      "sport"
    ],
    "items": [
      "Синий пуховик с высоким воротом — зимняя версия ниже колена с капюшоном",
      "Белая зипка Polo Ralph Lauren Double-Knit Full-Zip Hoodie",
      "Термолонгслив и термолегинсы",
      "Голубые багги из плотного денима на утеплённой подкладке",
      "Утеплённые песочные ботинки из нубука",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "men",
    "weather": "frost",
    "style": [
      "dark",
      "luxury",
      "streetwear"
    ],
    "items": [
      "Чёрная парка с клетчатой подкладкой",
      "Чёрный джемпер с жаккардовым узором",
      "Графитовые джинсы с нашивками",
      "Чёрные зимние ботинки на шнуровке",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "men",
    "weather": "deepFrost",
    "style": [
      "dark",
      "luxury",
      "streetwear"
    ],
    "items": [
      "Чёрная парка с клетчатой подкладкой — зимняя версия ниже колена с капюшоном",
      "Чёрный джемпер с жаккардовым узором",
      "Термолонгслив и термолегинсы",
      "Графитовые джинсы с нашивками на утеплённой подкладке",
      "Чёрные зимние ботинки на шнуровке",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "men",
    "weather": "frost",
    "style": [
      "oldmoney",
      "stockholm",
      "clean",
      "casual"
    ],
    "items": [
      "Тёмно-оливковое пуховое пальто",
      "Кремовый свитер с косами",
      "Тёмные шерстяные брюки с защипами",
      "Коричневые ботинки с шерстяной подкладкой",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "men",
    "weather": "deepFrost",
    "style": [
      "oldmoney",
      "stockholm",
      "clean",
      "casual"
    ],
    "items": [
      "Тёмно-оливковое пуховое пальто — зимняя версия ниже колена с капюшоном",
      "Кремовый свитер с косами",
      "Термолонгслив и термолегинсы",
      "Тёмные шерстяные брюки с защипами на утеплённой подкладке",
      "Коричневые ботинки с шерстяной подкладкой",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "women",
    "weather": "frost",
    "style": [
      "stockholm",
      "clean",
      "casual"
    ],
    "items": [
      "Шоколадный пуховик с капюшоном",
      "Свитер из молочной шерсти",
      "Прямые джинсы индиго",
      "Коричневые зимние ботинки на толстой подошве",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "women",
    "weather": "deepFrost",
    "style": [
      "stockholm",
      "clean",
      "casual"
    ],
    "items": [
      "Шоколадный пуховик с капюшоном — зимняя версия ниже колена с капюшоном",
      "Свитер из молочной шерсти",
      "Термолонгслив и термолегинсы",
      "Прямые джинсы индиго на утеплённой подкладке",
      "Коричневые зимние ботинки на толстой подошве",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "women",
    "weather": "frost",
    "style": [
      "streetwear",
      "sport",
      "y2k"
    ],
    "items": [
      "Графитовый пуховик со стойкой",
      "Чёрная флисовая зипка",
      "Серые камуфляжные карго",
      "Высокие чёрные зимние ботинки",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "women",
    "weather": "deepFrost",
    "style": [
      "streetwear",
      "sport",
      "y2k"
    ],
    "items": [
      "Графитовый пуховик со стойкой — зимняя версия ниже колена с капюшоном",
      "Чёрная флисовая зипка",
      "Термолонгслив и термолегинсы",
      "Серые камуфляжные карго на утеплённой подкладке",
      "Высокие чёрные зимние ботинки",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "women",
    "weather": "frost",
    "style": [
      "luxury",
      "oldmoney",
      "dark"
    ],
    "items": [
      "Чёрное пуховое пальто с поясом",
      "Шоколадная шерстяная водолазка",
      "Чёрные шерстяные брюки",
      "Высокие кожаные сапоги с меховой подкладкой",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  {
    "gender": "women",
    "weather": "deepFrost",
    "style": [
      "luxury",
      "oldmoney",
      "dark"
    ],
    "items": [
      "Чёрное пуховое пальто с поясом — зимняя версия ниже колена с капюшоном",
      "Шоколадная шерстяная водолазка",
      "Термолонгслив и термолегинсы",
      "Чёрные шерстяные брюки на утеплённой подкладке",
      "Высокие кожаные сапоги с меховой подкладкой",
      "Шапка бини из шерсти",
      "Объёмный шарф",
      "Утеплённые варежки"
    ]
  },
  // Дополнительные универсальные комплекты по погоде и стилю.
  {
    gender: "any", weather: "deepFrost", style: "streetwear",
    items: [
      "Длинная парка хаки",
      "Комплект термобелья",
      "Графитовое худи со спущенным плечом",
      "Широкие карго с клапанами на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "deepFrost", style: "oldmoney",
    items: [
      "Пуховое пальто цвета табака",
      "Комплект термобелья",
      "Синий свитер с косами",
      "Тёмно-синие брюки с защипами на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "deepFrost", style: "clean",
    items: [
      "Молочный длинный пуховик",
      "Комплект термобелья",
      "Белый джемпер с круглым воротом",
      "Молочные прямые брюки на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "deepFrost", style: "casual",
    items: [
      "Графитовая парка до колена",
      "Комплект термобелья",
      "Серый свитшот",
      "Синие джинсы relaxed fit на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "deepFrost", style: "sport",
    items: [
      "Длинный пуховик с кулиской",
      "Комплект термобелья",
      "Флис на короткой молнии",
      "Джоггеры с лампасами на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "deepFrost", style: "y2k",
    items: [
      "Серебристый удлинённый пуховик",
      "Комплект термобелья",
      "Приталенная зипка с контрастным кантом",
      "Вытертые серые багги на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "deepFrost", style: "stockholm",
    items: [
      "Длинная стёганая парка",
      "Комплект термобелья",
      "Серый кардиган крупной вязки",
      "Прямые джинсы индиго на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "deepFrost", style: "luxury",
    items: [
      "Длинное шоколадное пуховое пальто",
      "Комплект термобелья",
      "Кашемировая водолазка",
      "Шоколадные брюки со стрелками на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "deepFrost", style: "dark",
    items: [
      "Чёрный пуховик-кокон до колена",
      "Комплект термобелья",
      "Чёрный джемпер в рубчик",
      "Чёрные широкие джинсы на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "frost", style: "streetwear",
    items: [
      "Объёмный синий пуховик с капюшоном",
      "Комплект термобелья",
      "Графитовое худи со спущенным плечом",
      "Широкие карго с клапанами на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "frost", style: "oldmoney",
    items: [
      "Утеплённое пальто из шерсти",
      "Комплект термобелья",
      "Синий свитер с косами",
      "Тёмно-синие брюки с защипами на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "frost", style: "clean",
    items: [
      "Песочный пуховик до бедра",
      "Комплект термобелья",
      "Белый джемпер с круглым воротом",
      "Молочные прямые брюки на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "frost", style: "casual",
    items: [
      "Стёганая парка цвета хвои",
      "Комплект термобелья",
      "Серый свитшот",
      "Синие джинсы relaxed fit на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "frost", style: "sport",
    items: [
      "Утеплённая лыжная куртка",
      "Комплект термобелья",
      "Флис на короткой молнии",
      "Джоггеры с лампасами на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "frost", style: "y2k",
    items: [
      "Вишнёвый глянцевый пуховик до бедра",
      "Комплект термобелья",
      "Приталенная зипка с контрастным кантом",
      "Вытертые серые багги на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "frost", style: "stockholm",
    items: [
      "Утеплённый бушлат",
      "Комплект термобелья",
      "Серый кардиган крупной вязки",
      "Прямые джинсы индиго на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "frost", style: "luxury",
    items: [
      "Шоколадная дублёнка до бедра",
      "Комплект термобелья",
      "Кашемировая водолазка",
      "Шоколадные брюки со стрелками на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "frost", style: "dark",
    items: [
      "Чёрная зимняя парка",
      "Комплект термобелья",
      "Чёрный джемпер в рубчик",
      "Чёрные широкие джинсы на утеплённой подкладке",
      "Высокие зимние ботинки на утеплённой подкладке",
      "Шапка бини в рубчик",
      "Шерстяной шарф",
      "Утеплённые варежки",
    ],
  },
  {
    gender: "any", weather: "cold", style: "streetwear",
    items: [
      "Дутый бомбер с высоким воротом",
      "Графитовое худи со спущенным плечом",
      "Широкие карго с клапанами",
      "Кожаные ботинки на рельефной подошве",
      "Шапка бини в рубчик",
    ],
  },
  {
    gender: "any", weather: "cold", style: "oldmoney",
    items: [
      "Стёганая куртка с вельветовым воротником",
      "Синий свитер с косами",
      "Тёмно-синие брюки с защипами",
      "Кожаные ботинки на рельефной подошве",
      "Шапка бини в рубчик",
    ],
  },
  {
    gender: "any", weather: "cold", style: "clean",
    items: [
      "Светлая утеплённая куртка",
      "Белый джемпер с круглым воротом",
      "Молочные прямые брюки",
      "Кожаные ботинки на рельефной подошве",
      "Шапка бини в рубчик",
    ],
  },
  {
    gender: "any", weather: "cold", style: "casual",
    items: [
      "Короткая парка на подкладке",
      "Серый свитшот",
      "Синие джинсы relaxed fit",
      "Кожаные ботинки на рельефной подошве",
      "Шапка бини в рубчик",
    ],
  },
  {
    gender: "any", weather: "cold", style: "sport",
    items: [
      "Спортивный пуховик со стойкой",
      "Флис на короткой молнии",
      "Джоггеры с лампасами",
      "Кожаные ботинки на рельефной подошве",
      "Шапка бини в рубчик",
    ],
  },
  {
    gender: "any", weather: "cold", style: "y2k",
    items: [
      "Серебристый дутый бомбер",
      "Приталенная зипка с контрастным кантом",
      "Вытертые серые багги",
      "Кожаные ботинки на рельефной подошве",
      "Шапка бини в рубчик",
    ],
  },
  {
    gender: "any", weather: "cold", style: "stockholm",
    items: [
      "Серое шерстяное пальто",
      "Серый кардиган крупной вязки",
      "Прямые джинсы индиго",
      "Кожаные ботинки на рельефной подошве",
      "Шапка бини в рубчик",
    ],
  },
  {
    gender: "any", weather: "cold", style: "luxury",
    items: [
      "Дублёнка цвета эспрессо",
      "Кашемировая водолазка",
      "Шоколадные брюки со стрелками",
      "Кожаные ботинки на рельефной подошве",
      "Шапка бини в рубчик",
    ],
  },
  {
    gender: "any", weather: "cold", style: "dark",
    items: [
      "Чёрная стёганая куртка",
      "Чёрный джемпер в рубчик",
      "Чёрные широкие джинсы",
      "Кожаные ботинки на рельефной подошве",
      "Шапка бини в рубчик",
    ],
  },
  {
    gender: "any", weather: "cool", style: "streetwear",
    items: [
      "Кожаный бомбер",
      "Графитовое худи со спущенным плечом",
      "Широкие карго с клапанами",
      "Nike Air Force 1 Low White",
    ],
  },
  {
    gender: "any", weather: "cool", style: "oldmoney",
    items: [
      "Оливковая полевая куртка",
      "Синий свитер с косами",
      "Тёмно-синие брюки с защипами",
      "Коричневые замшевые лоферы",
    ],
  },
  {
    gender: "any", weather: "cool", style: "clean",
    items: [
      "Молочная куртка-рубашка",
      "Белый джемпер с круглым воротом",
      "Молочные прямые брюки",
      "adidas Stan Smith White",
    ],
  },
  {
    gender: "any", weather: "cool", style: "casual",
    items: [
      "Куртка из плотного денима",
      "Серый свитшот",
      "Синие джинсы relaxed fit",
      "New Balance 574 Grey",
    ],
  },
  {
    gender: "any", weather: "cool", style: "sport",
    items: [
      "Ветровка с подкладкой",
      "Флис на короткой молнии",
      "Джоггеры с лампасами",
      "ASICS GEL-KAYANO 14",
    ],
  },
  {
    gender: "any", weather: "cool", style: "y2k",
    items: [
      "Гоночная куртка с нашивками",
      "Приталенная зипка с контрастным кантом",
      "Вытертые серые багги",
      "Серебристые кроссовки в сетку",
    ],
  },
  {
    gender: "any", weather: "cool", style: "stockholm",
    items: [
      "Песочный тренч",
      "Серый кардиган крупной вязки",
      "Прямые джинсы индиго",
      "adidas Samba OG Black",
    ],
  },
  {
    gender: "any", weather: "cool", style: "luxury",
    items: [
      "Бордовая замшевая куртка",
      "Кашемировая водолазка",
      "Шоколадные брюки со стрелками",
      "Чёрные кожаные лоферы",
    ],
  },
  {
    gender: "any", weather: "cool", style: "dark",
    items: [
      "Чёрный бомбер на молнии",
      "Чёрный джемпер в рубчик",
      "Чёрные широкие джинсы",
      "Чёрные кожаные дерби",
    ],
  },
  {
    gender: "any", weather: "mild", style: "streetwear",
    items: [
      "Графитовое худи со спущенным плечом",
      "Футболка оверсайз с принтом на спине",
      "Широкие карго с клапанами",
      "Nike Air Force 1 Low White",
    ],
  },
  {
    gender: "any", weather: "mild", style: "oldmoney",
    items: [
      "Синий свитер с косами",
      "Поло из хлопка с тёмным кантом",
      "Тёмно-синие брюки с защипами",
      "Коричневые замшевые лоферы",
    ],
  },
  {
    gender: "any", weather: "mild", style: "clean",
    items: [
      "Белый джемпер с круглым воротом",
      "Белая футболка прямого кроя",
      "Молочные прямые брюки",
      "adidas Stan Smith White",
    ],
  },
  {
    gender: "any", weather: "mild", style: "casual",
    items: [
      "Серый свитшот",
      "Футболка в тонкую полоску",
      "Синие джинсы relaxed fit",
      "New Balance 574 Grey",
    ],
  },
  {
    gender: "any", weather: "mild", style: "sport",
    items: [
      "Флис на короткой молнии",
      "Свободное сетчатое джерси",
      "Джоггеры с лампасами",
      "ASICS GEL-KAYANO 14",
    ],
  },
  {
    gender: "any", weather: "mild", style: "y2k",
    items: [
      "Приталенная зипка с контрастным кантом",
      "Футболка с контрастными рукавами реглан",
      "Вытертые серые багги",
      "Серебристые кроссовки в сетку",
    ],
  },
  {
    gender: "any", weather: "mild", style: "stockholm",
    items: [
      "Серый кардиган крупной вязки",
      "Голубая рубашка в полоску",
      "Прямые джинсы индиго",
      "adidas Samba OG Black",
    ],
  },
  {
    gender: "any", weather: "mild", style: "luxury",
    items: [
      "Кашемировая водолазка",
      "Рубашка из шёлка цвета шампанского",
      "Шоколадные брюки со стрелками",
      "Чёрные кожаные лоферы",
    ],
  },
  {
    gender: "any", weather: "mild", style: "dark",
    items: [
      "Чёрный джемпер в рубчик",
      "Графитовая вываренная футболка",
      "Чёрные широкие джинсы",
      "Чёрные кожаные дерби",
    ],
  },
  {
    gender: "any", weather: "warm", style: "streetwear",
    items: [
      "Футболка оверсайз с принтом на спине",
      "Широкие карго с клапанами",
      "Nike Air Force 1 Low White",
    ],
  },
  {
    gender: "any", weather: "warm", style: "oldmoney",
    items: [
      "Поло из хлопка с тёмным кантом",
      "Тёмно-синие брюки с защипами",
      "Коричневые замшевые лоферы",
    ],
  },
  {
    gender: "any", weather: "warm", style: "clean",
    items: [
      "Белая футболка прямого кроя",
      "Молочные прямые брюки",
      "adidas Stan Smith White",
    ],
  },
  {
    gender: "any", weather: "warm", style: "casual",
    items: [
      "Футболка в тонкую полоску",
      "Синие джинсы relaxed fit",
      "New Balance 574 Grey",
    ],
  },
  {
    gender: "any", weather: "warm", style: "sport",
    items: [
      "Свободное сетчатое джерси",
      "Джоггеры с лампасами",
      "ASICS GEL-KAYANO 14",
    ],
  },
  {
    gender: "any", weather: "warm", style: "y2k",
    items: [
      "Футболка с контрастными рукавами реглан",
      "Вытертые серые багги",
      "Серебристые кроссовки в сетку",
    ],
  },
  {
    gender: "any", weather: "warm", style: "stockholm",
    items: [
      "Голубая рубашка в полоску",
      "Прямые джинсы индиго",
      "adidas Samba OG Black",
    ],
  },
  {
    gender: "any", weather: "warm", style: "luxury",
    items: [
      "Рубашка из шёлка цвета шампанского",
      "Шоколадные брюки со стрелками",
      "Чёрные кожаные лоферы",
    ],
  },
  {
    gender: "any", weather: "warm", style: "dark",
    items: [
      "Графитовая вываренная футболка",
      "Чёрные широкие джинсы",
      "Чёрные кожаные дерби",
    ],
  },
  {
    gender: "any", weather: "hot", style: "streetwear",
    items: [
      "Футболка оверсайз с принтом на спине",
      "Длинные джинсовые бермуды",
      "Nike Air Force 1 Low White",
    ],
  },
  {
    gender: "any", weather: "hot", style: "oldmoney",
    items: [
      "Поло из хлопка с тёмным кантом",
      "Бежевые льняные брюки",
      "Коричневые замшевые лоферы",
    ],
  },
  {
    gender: "any", weather: "hot", style: "clean",
    items: [
      "Белая футболка прямого кроя",
      "Белые брюки из хлопка",
      "adidas Stan Smith White",
    ],
  },
  {
    gender: "any", weather: "hot", style: "casual",
    items: [
      "Футболка в тонкую полоску",
      "Песочные шорты чинос",
      "New Balance 574 Grey",
    ],
  },
  {
    gender: "any", weather: "hot", style: "sport",
    items: [
      "Свободное сетчатое джерси",
      "Чёрные сетчатые шорты",
      "ASICS GEL-KAYANO 14",
    ],
  },
  {
    gender: "any", weather: "hot", style: "y2k",
    items: [
      "Футболка с контрастными рукавами реглан",
      "Шорты карго с кулиской",
      "Серебристые кроссовки в сетку",
    ],
  },
  {
    gender: "any", weather: "hot", style: "stockholm",
    items: [
      "Голубая рубашка в полоску",
      "Свободные льняные брюки",
      "adidas Samba OG Black",
    ],
  },
  {
    gender: "any", weather: "hot", style: "luxury",
    items: [
      "Рубашка из шёлка цвета шампанского",
      "Кремовые брюки из льна",
      "Чёрные кожаные лоферы",
    ],
  },
  {
    gender: "any", weather: "hot", style: "dark",
    items: [
      "Графитовая вываренная футболка",
      "Чёрные бермуды из хлопка",
      "Чёрные кожаные дерби",
    ],
  },
];
