<script setup lang="ts">
  import { changelogByMinor, type ChangelogRelease } from "@/docs/changelog";
  import { npmUrl } from "@/docs/nav";
  import { inlineMarkdown } from "@/docs/utils";
  import pkg from "../../package.json";

  const query = ref("");
  const showDependencies = ref(false);

  const sectionStyle: Record<string, { color: string; icon: string }> = {
    Added: { color: "success", icon: "mdi-plus-circle-outline" },
    Changed: { color: "info", icon: "mdi-swap-horizontal-circle-outline" },
    Fixed: { color: "warning", icon: "mdi-wrench-outline" },
    Removed: { color: "error", icon: "mdi-minus-circle-outline" },
    Deprecated: { color: "grey", icon: "mdi-clock-alert-outline" },
    Security: { color: "error", icon: "mdi-shield-alert-outline" },
  };

  const isDependenciesOnly = (release: ChangelogRelease) =>
    !release.notes.length &&
    release.sections.every((section) => section.items.every((item) => /^dependencies updated/i.test(item)));

  const matches = (release: ChangelogRelease) => {
    const terms = query.value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return true;

    const text = [release.version, release.date, ...release.notes, ...release.sections.flatMap((s) => [s.title, ...s.items])]
      .join(" ")
      .toLowerCase();
    // "datepicker" also finds "date picker" and "date-picker"
    const compact = text.replace(/[\s-]+/g, "");
    return terms.every((term) => text.includes(term) || compact.includes(term.replace(/-/g, "")));
  };

  const groups = computed(() =>
    changelogByMinor
      .map((group) => ({
        ...group,
        releases: group.releases.filter(
          (release) => matches(release) && (showDependencies.value || !isDependenciesOnly(release))
        ),
      }))
      .filter((group) => group.releases.length)
  );

  const anchor = (version: string) => `v${version.toLowerCase().replaceAll(".", "-")}`;
  const formatDate = (date?: string) =>
    date ? new Date(`${date}T00:00:00`).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";
</script>

<template>
  <DocsPage
    title="Changelog"
    description="Notable changes of every release. The source is [CHANGELOG.md](https://github.com/ianic-gr/DataForms2/blob/main/CHANGELOG.md), in the [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format."
    :tags="[`latest: v${pkg.version}`]"
    edit-path="CHANGELOG.md"
  >
    <div class="d-flex flex-wrap align-center ga-4 mb-2">
      <v-text-field
        v-model="query"
        placeholder="Filter releases, e.g. “datepicker” or “1.16”"
        prepend-inner-icon="mdi-filter-variant"
        variant="outlined"
        density="compact"
        hide-details
        clearable
        min-width="300"
        max-width="420"
        class="flex-grow-1"
        rounded="lg"
      />
      <v-switch
        v-model="showDependencies"
        label="Show dependency-only releases"
        color="primary"
        density="compact"
        hide-details
        inset
      />
      <v-spacer />
      <v-btn :href="npmUrl" target="_blank" variant="text" prepend-icon="mdi-package-variant-closed" class="text-none">
        npm
      </v-btn>
    </div>

    <p v-if="!groups.length" class="text-medium-emphasis py-8 text-center">No release matches “{{ query }}”.</p>

    <template v-for="group in groups" :key="group.title">
      <DocsHeading :id="anchor(group.title)">
        {{ /^\d/.test(group.title) ? `v${group.title}` : group.title }}
      </DocsHeading>

      <v-card
        v-for="release in group.releases"
        :id="anchor(release.version)"
        :key="release.version"
        variant="outlined"
        rounded="lg"
        class="docs-release mb-4"
      >
        <div class="d-flex flex-wrap align-center ga-2 px-4 py-3 docs-release__header">
          <a :href="`#${anchor(release.version)}`" class="docs-release__version docs-mono">
            {{ /^\d/.test(release.version) ? `v${release.version}` : release.version }}
          </a>
          <v-chip v-if="release.version === pkg.version" size="x-small" color="primary" variant="flat" label>
            latest
          </v-chip>
          <v-chip v-if="release.version === 'Unreleased'" size="x-small" color="secondary" variant="flat" label>
            next
          </v-chip>
          <v-spacer />
          <span v-if="release.date" class="text-body-small text-medium-emphasis">
            <v-icon icon="mdi-calendar-blank-outline" size="14" class="me-1" />{{ formatDate(release.date) }}
          </span>
        </div>

        <v-divider />

        <div class="px-4 py-3 docs-prose">
          <!-- eslint-disable-next-line vue/no-v-html -->
          <p v-for="note in release.notes" :key="note" class="mb-2" v-html="inlineMarkdown(note)" />

          <div v-for="section in release.sections" :key="section.title" class="docs-release__section">
            <v-chip
              :color="sectionStyle[section.title]?.color ?? 'grey'"
              :prepend-icon="sectionStyle[section.title]?.icon ?? 'mdi-circle-small'"
              size="small"
              variant="tonal"
              label
              class="mb-1 font-weight-medium"
            >
              {{ section.title }}
            </v-chip>
            <ul class="mb-2">
              <!-- eslint-disable-next-line vue/no-v-html -->
              <li v-for="item in section.items" :key="item" v-html="inlineMarkdown(item)" />
            </ul>
          </div>
        </div>
      </v-card>
    </template>
  </DocsPage>
</template>

<style lang="scss">
  .docs-release {
    scroll-margin-top: 80px;

    &__header {
      background: rgb(var(--v-theme-surface-light));
    }

    &__version {
      font-size: 1rem;
      font-weight: 700;
      color: rgb(var(--v-theme-on-surface)) !important;
      text-decoration: none;

      &:hover {
        color: rgb(var(--v-theme-primary)) !important;
      }
    }

    &__section ul {
      margin-top: 4px;
    }
  }
</style>
