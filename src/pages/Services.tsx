import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import Seo from "../components/Seo";
import ServiceIcon, { type ServiceIconName } from "../components/ServiceIcon";
import { assets } from "../data/assets";
import { drainagePackages, serviceFaq, services } from "../data/content";
import { useLang } from "../i18n/LangContext";
import { useT } from "../i18n/useT";
import { useLocalePath } from "../i18n/routes";

type Service = (typeof services)[number];

export default function Services() {
  const t = useT();
  const { contentLocale } = useLang();
  const localePath = useLocalePath();
  const isRu = contentLocale === "ru";

  const l = (v: { ru: string; en?: string }) => v[contentLocale] ?? v.ru;

  const service = (ru: string): Service => {
    const found = services.find((item) => item.title.ru === ru);
    if (!found) throw new Error(`Unknown service: ${ru}`);
    return found;
  };

  const survey = service("Предпроектное обследование");
  const concept = service("Концептуальный проект");
  const working = service("Рабочая документация");
  const visualization = service("3D-визуализация к проекту");
  const dendroplan = service("Дендроплан и посадочная ведомость");
  const lighting = service("Проект освещения участка");
  const irrigation = service("Проект автополива");
  const supervision = service("Авторский надзор");
  const works = service("Ведение проекта");
  const care = service("Уход");

  /** One service card: title, price, body, optional details behind a disclosure. */
  const serviceCard = (item: Service) => (
    <article
      key={item.title.ru}
      className={`flex h-full flex-col border p-6 sm:p-7 ${
        item.recommended
          ? "border-2 border-graphite bg-white/60"
          : "border-graphite/15 bg-white/40"
      }`}
    >
      {item.tag && (
        <span className="mb-4 w-fit bg-graphite px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-cream">
          {l(item.tag)}
        </span>
      )}
      <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
        {l(item.title)}
      </h4>
      {item.price && (
        <p className="mt-2 text-sm font-semibold text-graphite/70">{l(item.price)}</p>
      )}
      <p className="mt-4 text-sm leading-relaxed text-graphite/75">{l(item.body)}</p>
      {item.summary && (
        <p className="mt-3 text-sm leading-relaxed text-graphite/75">{l(item.summary)}</p>
      )}
      {item.why && (
        <p className="mt-4 border-l-2 border-sage pl-4 text-sm leading-relaxed text-graphite/65">
          <span className="font-bold uppercase tracking-wide">
            {isRu ? "Чем полезно: " : "Why it helps: "}
          </span>
          {l(item.why)}
        </p>
      )}
      {item.includes && (
        <details className="group mt-5 border-t border-graphite/15 pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-[0.7rem] font-bold uppercase tracking-[0.14em] text-graphite/60">
            {isRu ? "Что входит в пакет" : "What is included"}
            <span
              aria-hidden="true"
              className="text-base transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-graphite/75">
            {item.includes.map((point) => (
              <li key={point.ru} className="flex gap-3">
                <span aria-hidden="true">—</span>
                <span>{l(point)}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );

  const groups: {
    id: string;
    icon: ServiceIconName;
    title: string;
    /** Short label for the sticky jump navigation. */
    navTitle: string;
    lede: string;
    content: React.ReactNode;
  }[] = [
    {
      id: "survey",
      icon: "survey",
      title: isRu ? "Обмер и геодезия" : "Survey & set-out",
      navTitle: isRu ? "Обмер" : "Survey",
      lede: isRu
        ? "Фактические данные участка: GNSS-обмер, вынос проектных точек и исполнительная схема до засыпки. Без них проект остаётся чертежом на бумаге."
        : "Real site data: GNSS survey, set-out of design points and an as-built record before backfill. Without them the design stays a drawing on paper.",
      content: (
        <>
          {serviceCard(survey)}
          <article className="border border-graphite/15 bg-white/40 p-6 sm:p-7">
            <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
              {isRu ? "Стоимость выезда с обмером" : "Survey visit pricing"}
            </h4>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                {
                  zone: isRu ? "В пределах МКАД" : "Within MKAD",
                  price: "22 000 ₽",
                  enPrice: "₽22,000",
                },
                {
                  zone: isRu ? "До 30 км за МКАД" : "Up to 30 km outside MKAD",
                  price: "26 000 ₽",
                  enPrice: "₽26,000",
                },
                {
                  zone: isRu ? "31–60 км за МКАД" : "31–60 km outside MKAD",
                  price: "30 000 ₽",
                  enPrice: "₽30,000",
                },
                {
                  zone: isRu ? "61–100 км за МКАД" : "61–100 km outside MKAD",
                  price: "36 000 ₽",
                  enPrice: "₽36,000",
                },
              ].map((item) => (
                <div key={item.zone} className="border border-graphite/15 p-4">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-graphite/60">
                    {item.zone}
                  </p>
                  <p className="mt-2 font-expanded text-2xl font-black">
                    {isRu ? item.price : item.enPrice}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-graphite/65">
              {isRu
                ? "Обмер GNSS-приёмником (GPS) существующих объектов и высот для ландшафтного проекта, до 10 соток. Дополнительная площадь — от 1 500 ₽/сотка. Дальше 100 км — по расчёту. Для выноса точек заказчик предоставляет исходный официальный кадастровый DWG и систему координат. Мы не устанавливаем и не подтверждаем кадастровые границы."
                : "GNSS receiver (GPS) measurement of existing features and levels for a landscape project, up to 10 sotkas. Additional area: from ₽1,500 per sotka. Beyond 100 km: quoted individually. For set-out, the client supplies the original official cadastral DWG and coordinate system. We do not establish or certify cadastral boundaries."}
            </p>
          </article>
          <article className="border border-graphite/15 bg-white/40 p-6 sm:p-7">
            <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
              {isRu ? "Вынос точек по готовому проекту" : "Set-out from an existing design"}
            </h4>
            <p className="mt-2 text-sm font-semibold text-graphite/70">
              {isRu ? "от 18 000 ₽ за выезд" : "from ₽18,000 per visit"}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-graphite/75">
              {isRu
                ? "Если проект подготовила ваша строительная компания или другой проектировщик, вынесем GNSS-приёмником (GPS) до 10 согласованных точек по предоставленному DWG на участке до 10 соток. Стоимость выезда — от 18 000 ₽, каждая точка сверх десяти — от 2 000 ₽. Это помогает перенести готовое решение на местность без разметки «на глаз» и заказа дублирующего проекта. Сначала проверим DWG и систему координат; выезд за пределы МКАД рассчитывается отдельно."
                : "If your contractor or another designer prepared the plan, we can set out up to 10 agreed points with a GNSS receiver (GPS) from the supplied DWG on plots up to 10 sotkas. The visit costs from ₽18,000, and each point beyond the first ten from ₽2,000 per point. This transfers the existing design to the site without setting points by eye or commissioning a duplicate plan. We review the DWG and coordinate system first; travel outside MKAD is quoted separately."}
            </p>
          </article>
          <article className="border border-graphite/15 bg-white/40 p-6 sm:p-7">
            <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
              {isRu ? "Три задачи обмера" : "Three survey jobs"}
            </h4>
            <div className="mt-5 space-y-5">
              {[
                {
                  title: isRu ? "Съёмка участка для проекта" : "Site survey for design",
                  body: isRu
                    ? "GNSS-приёмником (GPS) фиксируем рельеф, существующие объекты и характерные точки для проектирования благоустройства."
                    : "Use a GNSS receiver (GPS) to capture terrain, existing features and key points for landscape design.",
                },
                {
                  title: isRu ? "Отметки и точки для строительства" : "Levels and construction points",
                  body: isRu
                    ? "Вынос GNSS-приёмником (GPS) согласованных отметок и мест будущих объектов: дома, бани, септика, колодца и инженерных узлов — по исходному проекту."
                    : "Set out agreed levels and locations with a GNSS receiver (GPS), including a house, sauna, septic system, well or utility points, from the supplied design.",
                },
                {
                  title: isRu ? "Фактическая схема после монтажа" : "As-built record after installation",
                  body: isRu
                    ? "GNSS-приёмником (GPS) фиксируем координаты и фактические высоты элементов до того, как их закроют грунтом или конструкциями."
                    : "Record coordinates and measured elevations with a GNSS receiver (GPS) before features are covered by soil or construction.",
                },
              ].map((item) => (
                <div key={item.title}>
                  <h5 className="font-bold uppercase tracking-wide">{item.title}</h5>
                  <p className="mt-1.5 text-sm leading-relaxed text-graphite/70">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </>
      ),
    },
    {
      id: "design",
      icon: "design",
      title: isRu ? "Проектирование" : "Design",
      navTitle: isRu ? "Проект" : "Design",
      lede: isRu
        ? "От планировки до рабочей документации: решения, по которым можно строить, считать объёмы и принимать подрядчика."
        : "From layout to working documentation: decisions you can build from, measure against and hand to a contractor.",
      content: (
        <>
          {serviceCard(concept)}
          {serviceCard(working)}
          {serviceCard(visualization)}
          {serviceCard(dendroplan)}
          {serviceCard(lighting)}
          {serviceCard(irrigation)}
          <article className="border border-graphite/15 bg-white/40 p-6 sm:p-7">
            <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
              {isRu ? "Как считать цены" : "How the prices work"}
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-graphite/70">
              {isRu
                ? "Цены за сотку (100 м²) указаны для участков до 10 соток с исходными данными, достаточными для проектирования. Минимальная стоимость покрывает объём работы даже на небольшом участке. Пакеты «Концептуальный проект» (от 9 000 ₽/сотка, минимум 70 000 ₽) и «Рабочая документация» (от 12 000 ₽/сотка, минимум 120 000 ₽) — альтернативные итоговые цены, они не складываются: концептуальный проект даёт решение по планировке, рабочая документация — то же решение с размерами, отметками и материалами, по которому можно строить. GNSS-обмер, дренаж и ливнёвка (от 18 000 ₽), проект освещения (от 25 000 ₽), проект автополива (от 25 000 ₽), дендроплан и посадочная ведомость (от 25 000 ₽), ведомость материалов и смета (от 15 000 ₽), расчёт объёмов выемки и насыпи (от 12 000 ₽) и 3D-визуализация (от 30 000 ₽) рассчитываются отдельно. Ведение проекта — от 45 000 ₽/мес, авторский надзор — от 15 000 ₽ за выезд, от 35 000 ₽/мес или от 120 000 ₽/сезон, сезонный уход — от 25 000 ₽/мес. Итоговый состав и цена фиксируются после брифа."
                : "Per-sotka (100 m²) rates apply to sites up to 10 sotkas with suitable base information. The minimum fee reflects the design effort even for a small plot. The Concept Design (from ₽9,000/sotka, ₽70,000 minimum) and Detailed Working Design (from ₽12,000/sotka, ₽120,000 minimum) prices are alternative package totals; they are not added together: the concept design gives the layout decision, the working documentation gives that same decision with dimensions, levels and materials — the set you can build from. GNSS site measurement, drainage and stormwater (from ₽18,000), lighting design (from ₽25,000), irrigation design (from ₽25,000), the dendroplan and planting schedule (from ₽25,000), the material schedule and estimate (from ₽15,000), cut-and-fill volume calculation (from ₽12,000) and 3D visualization (from ₽30,000) are priced separately. Project management runs from ₽45,000/month, design supervision from ₽15,000 per visit, ₽35,000/month or ₽120,000 per season, and seasonal care from ₽25,000/month. The final scope and price are confirmed after a brief."}
            </p>
          </article>
        </>
      ),
    },
    {
      id: "drainage",
      icon: "drainage",
      title: isRu ? "Дренаж и ливнёвка" : "Drainage & stormwater",
      navTitle: isRu ? "Дренаж" : "Drainage",
      lede: isRu
        ? "Как собрать воду с участка и кровли, куда проложить трубы и куда отвести сток — до того, как это станет дорогой ошибкой."
        : "How to collect water from the site and roof, where to run the pipes and where to send it — before that becomes an expensive mistake.",
      content: (
        <>
          {drainagePackages.map((item) => (
            <article
              key={item.title.ru}
              className="flex h-full flex-col border border-graphite/15 bg-white/40 p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <h4 className="max-w-sm font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
                  {l(item.title)}
                </h4>
                <p className="whitespace-nowrap text-sm font-bold text-graphite/75">
                  {l(item.price)}
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-graphite/75">
                {l(item.description)}
              </p>
              <ul className="mt-5 space-y-2 border-t border-graphite/15 pt-5 text-sm leading-relaxed text-graphite/75">
                {item.includes.map((point) => (
                  <li key={point.ru} className="flex gap-3">
                    <span aria-hidden="true" className="text-graphite/45">
                      —
                    </span>
                    <span>{l(point)}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <article className="border border-graphite/15 bg-white/40 p-6 sm:p-7">
            <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
              {isRu ? "Зачем нужна исполнительная схема" : "Why the as-built record matters"}
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-graphite/70">
              {isRu
                ? "Измеренная исполнительная схема уменьшает неопределённость: помогает сравнить фактические координаты и высоты с проектом, выявить расхождения до засыпки и сохранить расположение труб для будущих работ. Это может предотвратить повторное вскрытие грунта и оплату повторного проектирования. Траншея должна оставаться открытой."
                : "A measured as-built record reduces uncertainty: it helps compare actual coordinates and elevations with the plan, identify differences before backfill and preserve pipe locations for future work. This can help avoid reopening the ground or paying to recreate the design. Trenches must remain open."}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-graphite/70">
              {isRu
                ? "Измерения документируют координаты и высоты доступных точек; достижимая точность зависит от условий приёма GNSS/RTK и корректности исходной системы координат. Это помогает проверить положение и отметки труб, но не заменяет постоянное руководство бригадой или проверку всех скрытых характеристик монтажа. Выезд за МКАД рассчитывается отдельно."
                : "Measurements document coordinates and elevations at accessible points; achievable accuracy depends on GNSS/RTK reception and the supplied coordinate reference. This helps check pipe positions and levels, but does not replace ongoing crew management or verify every hidden aspect of installation. Travel outside MKAD is quoted separately."}
            </p>
          </article>
        </>
      ),
    },
    {
      id: "quantities",
      icon: "quantities",
      title: isRu ? "Объёмы и сметы" : "Quantities & estimates",
      navTitle: isRu ? "Сметы" : "Estimates",
      lede: isRu
        ? "Понять объём и бюджет до закупки материалов и выезда техники — по нашему проекту или по чертежам другой компании."
        : "Understand quantities and budget before ordering materials or bringing machinery to site — from our design or drawings supplied by another company.",
      content: (
        <>
          {[
            {
              title: isRu
                ? "Ведомость материалов и предварительная смета"
                : "Material schedule & preliminary estimate",
              price: isRu
                ? "от 15 000 ₽ за комплект · или от 2 000 ₽/сотка"
                : "from ₽15,000 per set · or from ₽2,000 per sotka",
              body: isRu
                ? "Посчитаем объёмы покрытий и оснований, бордюров, грунта, растений и других позиций по согласованным чертежам. В таблице можно сопоставить количества и актуальные ориентировочные цены поставщиков."
                : "Calculate quantities for paving and sub-bases, kerbs, soil, plants and other items from agreed drawings. The schedule can pair quantities with current indicative supplier prices.",
              why: isRu
                ? "Упрощает сравнение предложений, закупку по этапам и контроль перерасхода или нехватки материалов."
                : "Makes it easier to compare quotes, phase purchases and avoid ordering too much or too little.",
            },
            {
              title: isRu ? "Расчёт объёмов выемки и насыпи" : "Cut-and-fill volume calculation",
              price: isRu ? "от 12 000 ₽ за участок" : "from ₽12,000 per site",
              body: isRu
                ? "По существующим и проектным отметкам рассчитаем объём разработки и подсыпки грунта, баланс земляных масс и ориентировочную потребность в вывозе или завозе."
                : "Using existing and proposed levels, calculate excavation and fill volumes, cut/fill balance, and indicative soil removal or import needs.",
              why: isRu
                ? "Помогает заранее оценить объём работы экскаватора, логистику грунта и влияние планировки на бюджет."
                : "Helps estimate excavator workload, soil logistics and the budget impact of grading in advance.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="border border-graphite/15 bg-white/40 p-6 sm:p-7"
            >
              <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
                {item.title}
              </h4>
              {item.price && (
                <p className="mt-2 text-sm font-semibold text-graphite/70">
                  {item.price}
                </p>
              )}
              <p className="mt-4 text-sm leading-relaxed text-graphite/75">{item.body}</p>
              <p className="mt-4 border-l-2 border-sage pl-4 text-sm leading-relaxed text-graphite/65">
                <span className="font-bold uppercase tracking-wide">
                  {isRu ? "Чем полезно: " : "Why it helps: "}
                </span>
                {item.why}
              </p>
            </article>
          ))}
          <article className="border border-graphite/15 bg-white/40 p-6 sm:p-7">
            <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
              {isRu ? "Условия расчёта" : "What the estimate assumes"}
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-graphite/70">
              {isRu
                ? "Стоимость зависит от состава чертежей и точности исходных данных. Для расчёта земляных масс нужны актуальные данные рельефа и проектные отметки. Смета предварительная: фактические цены материалов, условия участка и объёмы работ могут измениться."
                : "Pricing depends on drawing scope and the quality of source data. Earthwork calculations require current terrain information and proposed levels. Estimates are preliminary; supplier prices, site conditions and actual quantities may change."}
            </p>
          </article>
        </>
      ),
    },
    {
      id: "construction",
      icon: "construction",
      title: isRu ? "Строительство и контроль" : "Construction & control",
      navTitle: isRu ? "Строительство" : "Construction",
      lede: isRu
        ? "Ведём проект и следим, чтобы на объекте строили по чертежу. Строит подрядчик, которого выбираете вы."
        : "We run the project and check that the site is built to the drawing. Your contractor does the building.",
      content: (
        <>
          {serviceCard(works)}
          {serviceCard(supervision)}
          {[
            {
              title: isRu ? "Подготовка и земляные работы" : "Preparation & earthworks",
              body: isRu
                ? "Подготовка основания, разработка грунта, планировка рельефа и вынос проектных отметок; земляные работы с привлечением экскаватора."
                : "Base preparation, excavation, grading and transfer of design levels, including excavator work.",
            },
            {
              title: isRu ? "Мощение и благоустройство" : "Paving & landscaping",
              body: isRu
                ? "Укладка брусчатки и бордюров, подготовительные слои, посадки и другие работы по согласованному проекту. Авторский надзор можно заказать отдельно."
                : "Paving and kerbs, sub-base preparation, planting and other work from the agreed design. Design supervision is available separately.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="border border-graphite/15 bg-white/40 p-6 sm:p-7"
            >
              <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
                {item.title}
              </h4>
              <p className="mt-4 text-sm leading-relaxed text-graphite/75">{item.body}</p>
            </article>
          ))}
          <article className="border border-graphite/15 bg-white/40 p-6 sm:p-7">
            <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
              {isRu ? "Кто выполняет работы" : "Who carries out the work"}
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-graphite/70">
              {isRu
                ? "Работы выполняет подрядчик, которого выбираете вы. Мы передаём ему проект, объёмы и график, ведём объёмы, сроки и качество — и отвечаем за то, чтобы на объекте строили по чертежу. Стоимость самих работ рассчитывается после осмотра участка и согласования объёмов. Аренда техники, инструмента, расходные материалы и доставка учитываются в смете отдельно."
                : "Your appointed contractor carries out the work. We hand them the design, the quantities and the schedule, we manage the quantities, the timing and the quality — and answer for the site being built to the drawing. The contractor's own cost is confirmed after reviewing the site and agreeing quantities. Equipment and tool rental, consumables and delivery are itemized in the estimate."}
            </p>
          </article>
          <article className="border border-graphite/15 bg-white/40 p-6 sm:p-7">
            <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
              {isRu ? "Разовая помощь на объекте" : "One-off on-site support"}
            </h4>
            <p className="mt-2 text-sm font-semibold text-graphite/70">
              {isRu ? "от 15 000 ₽ за выезд" : "from ₽15,000 per visit"}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-graphite/75">
              {isRu
                ? "Выезд до 2 часов в пределах МКАД: разберём вопросы заказчика и подрядчика по ландшафтному проекту, отметкам, покрытиям и последовательности работ; осмотрим видимые выполненные работы и дадим рекомендации. После выезда — краткое резюме с фото. Не является постоянным управлением бригадой или техническим надзором. За МКАД транспорт оплачивается отдельно."
                : "A visit of up to 2 hours within MKAD to discuss the landscape design, levels, paving and work sequence with you and your builder; review visible completed work and give recommendations. Includes a brief photo summary. This is not ongoing crew management or technical supervision. Travel outside MKAD is extra."}
            </p>
          </article>
        </>
      ),
    },
    {
      id: "care",
      icon: "care",
      title: isRu ? "Уход за садом" : "Garden care",
      navTitle: isRu ? "Уход" : "Care",
      lede: isRu
        ? "Сад приживается и живёт десятилетиями, если за ним следят. Сезонный уход — с апреля по октябрь, от 25 000 ₽/мес; разовый выезд — от 15 000 ₽."
        : "A garden establishes and lives for decades if someone looks after it. Seasonal care runs from April to October, from ₽25,000/month; a single visit is from ₽15,000.",
      content: (
        <>
          {serviceCard(care)}
          <article className="border border-graphite/15 bg-white/40 p-6 sm:p-7">
            <h4 className="font-expanded text-xl font-black uppercase leading-tight tracking-[-0.03em]">
              {isRu ? "Что входит в сезонный уход" : "What seasonal care covers"}
            </h4>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-graphite/75">
              {(
                isRu
                  ? [
                      "Стрижка газона, обрезка кустарников и деревьев",
                      "Прополка и рыхление, подкормка и полив",
                      "Уборка мусора и проверка состояния растений",
                    ]
                  : [
                      "Mowing the lawn, pruning shrubs and trees",
                      "Weeding, loosening, feeding and watering",
                      "Removing debris and checking the condition of plants",
                    ]
              ).map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true">—</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-graphite/70">
              {isRu
                ? "Уход можно начать сразу после завершения работ по проекту или подключить отдельно к готовому саду."
                : "Care can start as soon as the project works are finished, or be booked separately for an established garden."}
            </p>
          </article>
        </>
      ),
    },
  ];

  return (
    <>
      <Seo title={t("nav.services")} description={t("services.lede")} />
      <PageHeader
        eyebrow={t("services.eyebrow")}
        title={t("services.title")}
        lede={t("services.lede")}
        tone="cream"
      />

      <section className="bg-graphite px-4 py-16 text-cream sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-sage">
                {isRu
                  ? "ПРОЕКТИРУЕМ, ЧТОБЫ СТРОИТЬ УВЕРЕННО"
                  : "PLAN WITH CONFIDENCE. BUILD WITH FEWER SURPRISES."}
              </p>
              <h2 className="font-expanded text-4xl font-black uppercase leading-tight tracking-[-0.04em] sm:text-5xl">
                {isRu
                  ? "Меньше догадок сейчас — меньше дорогих переделок потом"
                  : "Fewer unknowns now. Fewer costly changes later."}
              </h2>
            </div>
            <div>
              <p className="leading-relaxed text-cream/75">
                {isRu
                  ? "Мы помогаем заранее согласовать планировку, размеры, высоты, материалы и последовательность работ. А если у вас уже есть проект, проверим, можно ли использовать его и дополнить только тем, чего не хватает. Так вы вкладываетесь в нужные решения и снижаете риск повторных работ, лишних закупок и поисков скрытых коммуникаций в будущем."
                  : "We help you agree the layout, dimensions, levels, materials and work sequence before construction. If you already have a design, we can check whether it can be used and add only what is missing. That helps you pay for the decisions you need and reduces the risk of rework, unnecessary purchases and future guesswork about buried utilities."}
              </p>
              <Link
                to={localePath("/contacts")}
                className="mt-6 inline-flex min-h-12 items-center justify-center bg-cream px-6 py-3 text-sm font-bold uppercase tracking-wide text-graphite transition-colors hover:bg-cream/85"
              >
                {isRu ? "Обсудить задачу" : "Discuss your project"}
              </Link>
            </div>
          </div>
          <div className="mt-12 grid gap-6 border-t border-cream/15 pt-6 md:grid-cols-3">
            {[
              {
                title: isRu ? "Сначала решить — потом строить" : "Decide before you build",
                body: isRu
                  ? "Увязать высоты дома, въезда, террасы и дорожек до укладки покрытий, чтобы не исправлять неудобные ступени и уклоны."
                  : "Coordinate house, driveway, terrace and path levels before paving, helping avoid awkward steps and slopes that are costly to fix later.",
              },
              {
                title: isRu ? "Оплачивать только недостающую работу" : "Pay only for what is missing",
                body: isRu
                  ? "Если есть пригодный проект, можем выполнить вынос и измерения по нему — без повторной оплаты за разработку такого же плана."
                  : "If you already have a usable design, we can set out and measure from it instead of charging you to redraw the same plan.",
              },
              {
                title: isRu ? "Сохранить данные на будущее" : "Keep a record for later",
                body: isRu
                  ? "Зафиксировать GNSS-координаты и высоты труб до засыпки, чтобы сравнить их с проектом и иметь схему для будущего ремонта или строительства."
                  : "Record GNSS coordinates and elevations before backfill, compare them with the plan and keep a reference for future repairs or construction.",
              },
            ].map((item) => (
              <article key={item.title}>
                <h3 className="font-expanded text-lg font-black uppercase tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 pb-20 text-graphite sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1760px]">
          <div className="mb-10 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-graphite/50">
              {isRu ? "ЧЕМ МЫ МОЖЕМ ПОМОЧЬ" : "HOW WE CAN HELP"}
            </p>
            <h2 className="font-expanded text-4xl font-black uppercase tracking-[-0.04em] sm:text-5xl">
              {isRu ? "Услуги по этапам проекта" : "Services by project stage"}
            </h2>
            <p className="mt-5 leading-relaxed text-graphite/70">
              {isRu
                ? "Можно заказать отдельный этап или пройти весь путь вместе с нами — от обмера участка и проекта до строительства и ухода."
                : "Choose a single service or work with us from site measurement and design through construction and maintenance."}
            </p>
          </div>

          {/* Jump navigation: one icon per group, sticky while the groups scroll. */}
          <nav
            aria-label={isRu ? "Разделы услуг" : "Service groups"}
            className="sticky top-[61px] z-30 -mx-4 mb-12 border-y border-graphite/15 bg-cream/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10"
          >
            <div className="no-scrollbar mx-auto flex max-w-[1760px] gap-2 overflow-x-auto">
              {groups.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  title={group.title}
                  className="flex shrink-0 items-center gap-3 border border-graphite/20 px-4 py-2.5 transition-colors hover:border-graphite hover:bg-graphite hover:text-cream"
                >
                  <ServiceIcon name={group.icon} className="h-5 w-5" />
                  <span className="whitespace-nowrap text-[0.7rem] font-bold uppercase tracking-[0.14em]">
                    {group.navTitle}
                  </span>
                </a>
              ))}
            </div>
          </nav>

          <div className="space-y-16">
            {groups.map((group, index) => (
              <section
                key={group.id}
                id={group.id}
                className="scroll-mt-[120px] border-t border-graphite/15 pt-12 first:border-t-0 first:pt-0"
              >
                <div className="grid gap-8 lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-14">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="grid h-14 w-14 shrink-0 place-items-center border border-graphite/25 text-graphite">
                        <ServiceIcon name={group.icon} className="h-7 w-7" />
                      </span>
                      <span className="font-expanded text-3xl font-black text-graphite/30">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-expanded text-2xl font-black uppercase leading-tight tracking-[-0.03em] sm:text-3xl">
                      {group.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-graphite/65">
                      {group.lede}
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">{group.content}</div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-graphite px-4 py-20 text-cream sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 max-w-3xl">
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-sage">
              {isRu ? "ПОЛЕЗНО ЗНАТЬ" : "GOOD TO KNOW"}
            </p>
            <h2 className="font-expanded text-4xl font-black uppercase tracking-[-0.04em] sm:text-5xl">
              {isRu ? "Частые вопросы" : "Frequently asked questions"}
            </h2>
            <p className="mt-5 leading-relaxed text-cream/70">
              {isRu
                ? "Короткие ответы помогут выбрать правильный момент и понять, какие исходные данные понадобятся."
                : "Quick answers to help you choose the right time to start and understand what information is needed."}
            </p>
          </div>
          <div className="divide-y divide-cream/15 border-y border-cream/15">
            {serviceFaq.map((item) => (
              <details key={item.question.ru} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-bold sm:text-lg">
                  <span>{l(item.question)}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl text-sage transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-4xl pt-4 leading-relaxed text-cream/70">
                  {l(item.answer)}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-16 text-graphite sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 border-t border-graphite/20 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-expanded text-2xl font-black uppercase tracking-[-0.03em]">
              {isRu ? "Нужен отдельный объём работ?" : "Need a tailored scope?"}
            </p>
            <p className="mt-2 max-w-2xl text-graphite/70">
              {isRu
                ? "Опишите участок и результат, который хотите получить — подготовим состав работ и точный расчёт."
                : "Tell us about the site and the result you need. We’ll propose a scope and provide a detailed quote."}
            </p>
          </div>
          <Link
            to={localePath("/contacts")}
            className="inline-flex min-h-12 items-center justify-center bg-graphite px-7 py-3 text-sm font-bold uppercase tracking-wide text-cream transition-colors hover:bg-graphite/80"
          >
            {isRu ? "Обсудить задачу" : "Discuss your project"}
          </Link>
        </div>
      </section>

      <section className="relative h-[50vh] min-h-[360px] w-full overflow-hidden bg-graphite">
        <img
          src={assets.studio}
          alt={t("services.photoAlt")}
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
      </section>
    </>
  );
}
