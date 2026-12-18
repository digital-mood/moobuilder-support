<script setup lang="ts">
// The mooBuilder lockup (Figma: Logo / Lockup): the symbol, the dot grid growing into page blocks, and the
// wordmark, with "moo" in the logo strong colour and "Builder" in the logo primary colour. Drawn inline so that
// both follow the light and dark tokens.
</script>

<template>
  <span class="Logo">
    <svg class="symbol" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect class="primary" x="3" y="3" width="18" height="4" rx="2" />
      <rect class="primary" x="3" y="10" width="4" height="4" rx="2" />
      <rect class="strong" x="10" y="10" width="11" height="4" rx="2" />
      <rect class="light" x="3" y="17" width="4" height="4" rx="2" />
      <rect class="primary" x="10" y="17" width="4" height="4" rx="2" />
      <rect class="strong" x="17" y="17" width="4" height="4" rx="2" />
    </svg>
    <!-- The wordmark is two spans, so a browser translator would read "moo" and "Builder" as two words and
         return "Moo Builder". Only the wordmark is kept out of translation: the rest of the site stays translatable. -->
    <span class="wordmark notranslate" translate="no"><span class="moo">moo</span><span class="builder">Builder</span></span>
  </span>
</template>

<style scoped>
.Logo {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.symbol {
  width: 24px;
  height: 24px;
  flex: none;
}

.primary {
  fill: var(--mb-color-logo-primary);
}

.strong {
  fill: var(--mb-color-logo-strong);
}

.light {
  fill: var(--mb-color-logo-light);
}

.wordmark {
  font-family: var(--mb-font-family-sans);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1;
}

.moo {
  color: var(--mb-color-logo-strong);
}

.builder {
  color: var(--mb-color-logo-primary);
}
</style>
