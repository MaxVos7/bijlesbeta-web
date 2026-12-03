<script setup lang="ts">
/**
 * The drukte band on `/bijles-in-utrecht`: the copy on the left, and on the
 * right a dark "live" card — this month's status, the places left, and the
 * expected drukte for the months ahead as a bar chart.
 *
 * "Live" means it follows the calendar, not a feed: the status and the first
 * bar are this month, read off `copy.expected`, and the count is whatever the
 * data says. The month is taken once on the server and carried to the client
 * in shared state, so the two can't disagree at a month boundary.
 *
 * The chart is one series on a 1–4 scale, so it has no legend: the level
 * names sit on the gridlines, height carries the level and the colour runs
 * from green (room) to full amber (full), each bar names itself on hover, and a screen reader gets
 * the months as a plain list.
 */
const props = defineProps<{
  copy: {
    kicker: string
    title: string
    body: string
    live: string
    place: string
    spots: { count: number; label: string }
    chartTitle: string
    nowTag: string
    levels: readonly string[]
    status: readonly string[]
    expected: readonly number[]
    span: number
    months: readonly string[]
    monthsShort: readonly string[]
  }
  /** The page's CTA label; the button scrolls to the proefles block. */
  cta: string
}>()

const thisMonth = useState('drukte-maand', () => new Date().getMonth())

const levelCount = computed(() => props.copy.levels.length)

/**
 * Per level, quiet to full. Two colours only: green while there is room —
 * the same green as the live dot — and full amber once it is busy; between
 * busy and full only the height differs. Static strings, so Tailwind sees them.
 */
const FILLS = ['bg-success-500', 'bg-brand-500/50', 'bg-brand-500', 'bg-brand-500']

const bars = computed(() =>
  Array.from({ length: props.copy.span }, (_, i) => {
    const month = (thisMonth.value + i) % 12
    const level = props.copy.expected[month] ?? 1
    return {
      key: month,
      now: i === 0,
      /** The last bar's label hangs left of it, so it can't run off the card. */
      last: i === props.copy.span - 1,
      short: props.copy.monthsShort[month],
      long: props.copy.months[month],
      levelName: props.copy.levels[level - 1] ?? '',
      height: `${(level / levelCount.value) * 100}%`,
      fill: FILLS[Math.min(level, FILLS.length) - 1],
    }
  }),
)

const status = computed(() => {
  const level = props.copy.expected[thisMonth.value] ?? 1
  return props.copy.status[level - 1] ?? ''
})

/** Gridlines at every level, top first, with the level's name beside them. */
const gridlines = computed(() =>
  props.copy.levels
    .map((name, i) => ({ name, bottom: `${((i + 1) / levelCount.value) * 100}%` }))
    .reverse(),
)
</script>

<template>
  <section class="bg-white px-[clamp(16px,4vw,40px)] pb-[clamp(56px,7vw,88px)]">
    <div class="mx-auto grid max-w-[1200px] items-center gap-[clamp(32px,5vw,64px)] md:grid-cols-2">
      <div class="min-w-0">
        <p class="kicker mb-2.5">{{ copy.kicker }}</p>
        <h2 class="mb-4 text-[clamp(23px,2.6vw,28px)] leading-[1.3] tracking-[-0.025em] text-balance">
          {{ copy.title }}
        </h2>
        <p class="mb-7 text-[15px] leading-[28px]">{{ copy.body }}</p>
        <a href="#proefles" class="btn-primary btn-lg">
          {{ cta }} <BtnArrow />
        </a>
      </div>

      <div class="min-w-0 rounded-block bg-ink-900 p-[clamp(20px,3vw,32px)] text-white shadow-panel">
        <div class="mb-6 flex items-start justify-between gap-4">
          <div class="min-w-0">
            <p class="mb-2 inline-flex items-center gap-2 font-display text-[12px] leading-4 font-bold tracking-[0.12em] text-success-500 uppercase">
              <span class="relative flex size-2.5" aria-hidden="true">
                <span class="absolute inset-0 rounded-full bg-success-500 opacity-75 motion-safe:animate-ping" />
                <span class="relative size-2.5 rounded-full bg-success-500" />
              </span>
              {{ copy.live }} · {{ copy.place }}
            </p>
            <p class="font-display text-[22px] leading-[30px] font-bold">{{ status }}</p>
          </div>
          <p class="shrink-0 text-right">
            <span class="block font-display text-[44px] leading-none font-bold text-brand-500 tabular-nums">
              {{ copy.spots.count }}
            </span>
            <span class="mt-1 block max-w-[18ch] text-[13px] leading-[18px] text-white/70">{{ copy.spots.label }}</span>
          </p>
        </div>

        <div class="border-t border-white/10 pt-5">
          <p class="mb-2 text-[13px] font-semibold text-white/70">{{ copy.chartTitle }}</p>

          <div class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
            <!-- The level names, each level with its gridline. -->
            <div class="relative mt-7 h-[150px]" aria-hidden="true">
              <!-- The names are placed absolutely, so these invisible copies
                   are what give the column its width. -->
              <span
                v-for="line in gridlines"
                :key="`size-${line.name}`"
                class="invisible block h-0 text-[11px] whitespace-nowrap"
              >{{ line.name }}</span>
              <span
                v-for="line in gridlines"
                :key="line.name"
                class="block translate-y-1/2 text-right text-[11px] leading-none whitespace-nowrap text-white/50"
                :style="{ position: 'absolute', right: 0, bottom: line.bottom }"
              >{{ line.name }}</span>
            </div>

            <div class="relative mt-7 h-[150px]">
              <div
                v-for="line in gridlines"
                :key="line.name"
                class="absolute inset-x-0 h-px bg-white/10"
                :style="{ bottom: line.bottom }"
                aria-hidden="true"
              />
              <div class="absolute inset-x-0 bottom-0 h-px bg-white/25" aria-hidden="true" />

              <ol
                class="relative grid h-full items-end gap-2"
                :style="{ gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` }"
                :aria-label="copy.chartTitle"
              >
                <li v-for="bar in bars" :key="bar.key" class="group relative flex h-full items-end">
                  <span class="sr-only">{{ bar.long }}: {{ bar.levelName.toLowerCase() }}<template v-if="bar.now"> ({{ copy.nowTag.toLowerCase() }})</template></span>

                  <div
                    class="w-full rounded-t-[4px] transition-opacity group-hover:opacity-90"
                    :class="bar.fill"
                    :style="{ height: bar.height }"
                    aria-hidden="true"
                  />

                  <!-- The current month is marked above its bar; on hover
                       every bar names itself in the same place. -->
                  <span
                    v-if="bar.now"
                    class="absolute left-1/2 -translate-x-1/2 rounded-btn bg-success-500 px-1.5 py-0.5 font-display text-[11px] leading-[14px] font-bold text-ink-900 group-hover:invisible"
                    :style="{ bottom: `calc(${bar.height} + 6px)` }"
                    aria-hidden="true"
                  >{{ copy.nowTag }}</span>
                  <span
                    class="pointer-events-none invisible absolute z-10 rounded-btn bg-white px-2 py-1 text-[12px] leading-4 whitespace-nowrap text-ink-800 shadow-float group-hover:visible"
                    :class="bar.last ? 'right-0' : 'left-1/2 -translate-x-1/2'"
                    :style="{ bottom: `calc(${bar.height} + 6px)` }"
                    aria-hidden="true"
                  ><span class="font-semibold capitalize">{{ bar.long }}</span> · {{ bar.levelName }}</span>
                </li>
              </ol>
            </div>

            <div />
            <div
              class="mt-2 grid gap-2 text-center text-[12px] leading-4"
              :style="{ gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` }"
              aria-hidden="true"
            >
              <span
                v-for="bar in bars"
                :key="bar.key"
                :class="bar.now ? 'font-bold text-white' : 'text-white/60'"
              >{{ bar.short }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
