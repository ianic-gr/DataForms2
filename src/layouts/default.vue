<script setup lang="ts">
  import { storeToRefs } from "pinia";
  import { useDisplay, useTheme } from "vuetify";
  import { useI18n } from "vue-i18n";
  import { docsNav, npmUrl, repoUrl } from "@/docs/nav";
  import { useDocsSettingsStore } from "@/stores/docsSettingsStore";
  import pkg from "../../package.json";
  import "@/styles/docs.scss";

  interface TocItem {
    id: string;
    text: string;
    level: number;
  }

  const theme = useTheme();
  const route = useRoute();
  const { lgAndUp, mdAndUp } = useDisplay();
  const { locale } = useI18n({ useScope: "global" });
  const settings = useDocsSettingsStore();
  const { theme: themeMode, uiLocale } = storeToRefs(settings);

  const drawer = ref<boolean | null>(null);
  const searchOpen = ref(false);
  const settingsOpen = ref(false);

  // ── Theme & UI language ────────────────────────────────────────────
  watch(themeMode, (mode) => theme.change(mode), { immediate: true });
  watch(uiLocale, (value) => (locale.value = value), { immediate: true });

  function toggleTheme(event: MouseEvent) {
    theme.setTransitionOrigin(event.currentTarget as HTMLElement);
    themeMode.value = theme.current.value.dark ? "light" : "dark";
  }

  // ── Navigation ─────────────────────────────────────────────────────
  const groupOf = (path: string) => docsNav.find((group) => group.items.some((item) => item.to === path))?.title;
  const openedGroups = ref<string[]>([groupOf(route.path) ?? docsNav[0]!.title]);

  watch(
    () => route.path,
    (path) => {
      const group = groupOf(path);
      if (group && !openedGroups.value.includes(group)) openedGroups.value = [...openedGroups.value, group];
    }
  );

  // ── Table of contents (h2 / h3 of the page) with scroll spy ────────
  const contentRef = ref<HTMLElement>();
  const toc = ref<TocItem[]>([]);
  const activeId = ref<string>();
  let observer: MutationObserver | undefined;

  const buildToc = () => {
    const headings = contentRef.value?.querySelectorAll<HTMLElement>("[data-toc]") ?? [];
    const items = [...headings].map((heading) => ({
      id: heading.id,
      text: heading.textContent?.replace(/^#\s*/, "").trim() ?? "",
      level: Number(heading.dataset.toc),
    }));

    if (JSON.stringify(items) !== JSON.stringify(toc.value)) toc.value = items;
    onScroll();
  };

  const onScroll = () => {
    let current: string | undefined;
    for (const item of toc.value) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top < 120) current = item.id;
    }
    activeId.value = current ?? toc.value[0]?.id;
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: "smooth" });
    history.replaceState(history.state, "", `#${id}`);
  };

  // Links generated from docs strings (data-internal) go through the router instead of reloading the page.
  const router = useRouter();
  const onContentClick = (event: MouseEvent) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[data-internal]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();
    router.push(link.dataset.internal!);
  };

  const onKeydown = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement;
    const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) || target.isContentEditable;

    if ((event.key === "k" && (event.ctrlKey || event.metaKey)) || (event.key === "/" && !typing)) {
      event.preventDefault();
      searchOpen.value = true;
    }
  };

  onMounted(() => {
    observer = new MutationObserver(() => buildToc());
    if (contentRef.value) observer.observe(contentRef.value, { childList: true, subtree: true });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeydown);
    buildToc();
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("keydown", onKeydown);
  });

  const scrollToHash = (delay = 300) => {
    if (route.hash) setTimeout(() => scrollTo(decodeURIComponent(route.hash.slice(1))), delay);
  };

  watch(
    () => route.path,
    async () => {
      await nextTick();
      buildToc();

      if (route.hash) scrollToHash();
      else window.scrollTo({ top: 0 });
    }
  );

  // Same page, new anchor (e.g. a link to a changelog release)
  watch(
    () => route.hash,
    () => scrollToHash(50)
  );

  // Deep link on first load: wait for the lazy page and its async content
  onMounted(() => scrollToHash(800));
</script>

<template>
  <v-app-bar flat border="b" class="docs-app-bar" height="64">
    <v-app-bar-nav-icon v-if="!lgAndUp" @click="drawer = !drawer" />

    <router-link to="/" class="d-flex align-center text-decoration-none text-high-emphasis ms-4">
      <v-avatar color="primary" rounded="lg" size="32" class="me-3">
        <v-icon icon="mdi-form-select" size="20" />
      </v-avatar>
      <span class="text-title-large font-weight-bold">DataForms</span>
      <span class="text-title-large font-weight-light ms-1">2</span>
    </router-link>

    <v-chip
      size="small"
      variant="tonal"
      color="primary"
      class="ms-3 font-weight-medium d-none d-sm-flex"
      to="/changelog"
      title="Changelog"
    >
      v{{ pkg.version }}
    </v-chip>

    <v-spacer />

    <v-btn
      v-if="mdAndUp"
      variant="tonal"
      class="docs-search-btn text-none me-2"
      prepend-icon="mdi-magnify"
      rounded="lg"
      @click="searchOpen = true"
    >
      <span class="text-medium-emphasis me-8">Search</span>
      <v-kbd class="text-body-small">Ctrl K</v-kbd>
    </v-btn>
    <v-btn v-else icon="mdi-magnify" @click="searchOpen = true" />

    <v-btn icon="mdi-github" :href="repoUrl" target="_blank" title="GitHub" />
    <v-btn icon="mdi-package-variant-closed" :href="npmUrl" target="_blank" title="npm" class="d-none d-sm-flex" />
    <v-btn
      :icon="theme.current.value.dark ? 'mdi-weather-night' : 'mdi-white-balance-sunny'"
      title="Toggle theme"
      @click="toggleTheme"
    />
    <v-btn icon="mdi-cog-outline" title="Settings" class="me-2" @click="settingsOpen = true" />
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" width="280" class="docs-nav">
    <v-list v-model:opened="openedGroups" open-strategy="multiple" density="compact" nav color="primary" class="pt-4">
      <v-list-group v-for="group in docsNav" :key="group.title" :value="group.title">
        <template #activator="{ props }">
          <v-list-item v-bind="props" :prepend-icon="group.icon" class="font-weight-bold">
            <v-list-item-title class="font-weight-bold">{{ group.title }}</v-list-item-title>
          </v-list-item>
        </template>

        <v-list-item
          v-for="item in group.items"
          :key="item.to"
          :to="item.to"
          :title="item.title"
          exact
          rounded="lg"
          class="docs-nav__item"
        >
          <template v-if="item.badge" #append>
            <v-chip size="x-small" color="success" variant="flat" label>{{ item.badge }}</v-chip>
          </template>
        </v-list-item>
      </v-list-group>
    </v-list>

    <template #append>
      <v-divider />
      <div class="d-flex align-center px-4 py-3 ga-2">
        <v-icon icon="mdi-tag-outline" size="18" class="text-medium-emphasis" />
        <div class="flex-grow-1">
          <div class="text-label-small text-uppercase docs-overline text-medium-emphasis">Version</div>
          <div class="docs-mono text-body-medium font-weight-bold">v{{ pkg.version }}</div>
        </div>
        <v-btn to="/changelog" size="small" variant="tonal" color="primary" rounded="lg" class="text-none" prepend-icon="mdi-history">
          Changelog
        </v-btn>
      </div>
    </template>
  </v-navigation-drawer>

  <v-navigation-drawer
    v-if="lgAndUp && toc.length"
    location="right"
    width="240"
    floating
    permanent
    class="docs-toc"
  >
    <div class="pt-8 pe-4">
      <div class="text-label-small text-uppercase docs-overline text-medium-emphasis mb-2 ps-4">Contents</div>
      <ul class="docs-toc__list">
        <li
          v-for="item in toc"
          :key="item.id"
          class="docs-toc__item"
          :class="{ 'docs-toc__item--active': item.id === activeId, 'docs-toc__item--sub': item.level === 3 }"
        >
          <a :href="`#${item.id}`" @click.prevent="scrollTo(item.id)">{{ item.text }}</a>
        </li>
      </ul>
    </div>
  </v-navigation-drawer>

  <v-main>
    <v-container class="docs-container px-4 px-md-8 py-8">
      <div ref="contentRef" @click="onContentClick">
        <router-view />
      </div>
    </v-container>
  </v-main>

  <DocsSearch v-model="searchOpen" />
  <DocsSettings v-model="settingsOpen" />
</template>
