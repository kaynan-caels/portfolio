<script setup lang="ts">
// Vue-island: filters + projectenraster op de Work-pagina.
// Astro geeft de projecten mee als props; Vue regelt alleen het filteren.
import { computed, ref, watch } from 'vue';

type Tag = 'web-design' | 'development' | 'photography';

interface ProjectItem {
  id: string;
  title: string;
  number: string;
  category: string;
  year: number;
  summary: string;
  href: string;
  tags: Tag[];
  image: { src: string; srcset: string; width: number; height: number; alt: string } | null;
}

const props = defineProps<{ projects: ProjectItem[] }>();

const filters: { value: Tag | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'web-design', label: 'Web design' },
  { value: 'development', label: 'Development' },
  { value: 'photography', label: 'Photography' },
];

const active = ref<Tag | 'all'>('all');

const filtered = computed(() =>
  active.value === 'all' ? props.projects : props.projects.filter((p) => p.tags.includes(active.value as Tag)),
);

// Paginatie: maximaal 6 projecten per pagina
const PER_PAGE = 6;
const page = ref(1);
const pageCount = computed(() => Math.max(1, Math.ceil(filtered.value.length / PER_PAGE)));
const visible = computed(() => filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE));

// Nieuwe filter? Dan terug naar pagina 1.
watch(active, () => (page.value = 1));

const root = ref<HTMLElement | null>(null);
function goTo(target: number) {
  if (target < 1 || target > pageCount.value || target === page.value) return;
  page.value = target;
  root.value?.scrollIntoView({ behavior: 'smooth', block: 'start' }); // terug naar boven het raster
}
</script>

<template>
  <div ref="root" class="c-project-grid">
    <div class="c-filters" role="group" aria-label="Filter projects">
      <button
        v-for="filter in filters"
        :key="filter.value"
        type="button"
        class="c-tag"
        :class="{ 'c-tag--active': active === filter.value }"
        :aria-pressed="active === filter.value"
        @click="active = filter.value"
      >
        {{ filter.label }}
      </button>
      <p class="c-filters__count" aria-live="polite">{{ filtered.length }} projects</p>
    </div>

    <TransitionGroup tag="ol" name="c-project-grid__list" class="c-project-grid__list">
      <li v-for="project in visible" :key="project.id" class="c-work__item">
        <span class="c-work__number" aria-hidden="true">{{ project.number }}</span>
        <a class="c-project-card" :href="project.href">
          <div class="c-project-card__image c-browser">
            <div class="c-browser__bar" aria-hidden="true">
              <span class="c-browser__dot"></span><span class="c-browser__dot"></span><span class="c-browser__dot"></span>
              <span class="c-browser__url" translate="no">kaynancaels.be/{{ project.id }}</span>
            </div>
            <div class="c-browser__screen">
            <img
              v-if="project.image"
              :src="project.image.src"
              :srcset="project.image.srcset"
              sizes="(min-width: 64rem) 416px, 100vw"
              :width="project.image.width"
              :height="project.image.height"
              :alt="project.image.alt"
              loading="lazy"
              decoding="async"
            />
            <span v-else class="c-project-card__placeholder" aria-hidden="true">{{ project.title }}</span>
            </div>
          </div>
          <div class="c-project-card__body">
            <p class="c-project-card__meta">Nº {{ project.number }} — {{ project.category }} · {{ project.year }}</p>
            <h2 class="c-project-card__title">{{ project.title }}</h2>
            <p class="c-project-card__text">{{ project.summary }}</p>
            <span class="c-project-card__link">View project →</span>
          </div>
        </a>
      </li>
    </TransitionGroup>

    <nav class="c-pagination" aria-label="Pagination">
      <button
        type="button"
        class="c-pagination__step"
        :class="{ 'is-hidden': page === 1 }"
        :tabindex="page === 1 ? -1 : 0"
        :aria-hidden="page === 1"
        @click="goTo(page - 1)"
      >
        ← Prev
      </button>
      <ol class="c-pagination__pages">
        <li v-for="n in pageCount" :key="n">
          <button
            type="button"
            class="c-pagination__page"
            :class="{ 'c-pagination__page--active': n === page }"
            :aria-current="n === page ? 'page' : undefined"
            :aria-label="`Page ${n}`"
            @click="goTo(n)"
          >
            {{ n }}
          </button>
        </li>
      </ol>
      <button
        type="button"
        class="c-pagination__step"
        :class="{ 'is-hidden': page === pageCount }"
        :tabindex="page === pageCount ? -1 : 0"
        :aria-hidden="page === pageCount"
        @click="goTo(page + 1)"
      >
        Next →
      </button>
    </nav>
  </div>
</template>
