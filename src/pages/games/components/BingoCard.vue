<script setup lang="ts">
import { ref, computed } from 'vue';

const placeholders = [
  `import { matchesGlob } from "node:path"`,
  `WHATWG Streams: "node:stream/web"`,
  `"node:fs/promises"`,
  `Using Symbols: Symbol('privateProperty')`,
  `Template Literals: await sql\`... \${userName}\``,
  `Node.js Test Runner: 'node:test'`,
  `Run Single Test: node --test tests/math.test.js`,
  `Native Mocking: { mock } from "node:test"`,
  `Native Test Coverage: node --experimental-test-coverage --test ./tests`,
  `Native Node.js Watch: node --watch app.js`,
  `Node.js Corepack for Package Management`,
  `Node.js dotenv Loader: node --env-file=./.env index.js`,
  `import.meta.filename`,
  `import.meta.dirname`,
  `Native Timer Promises: "node:timers/promises"`,
  `Node.js Permission Model: node --permission`,
  `Native Node.js Colors: util.styleText`,
  `Native TypeScript Support via Type Stripping`,
  `Native SQLite: import { DatabaseSync } from "node:sqlite"`,
  `Native Assert: partialDeepStrictEqual`,
  'Node.js: pathToFileURL',
  'Node.js: util.parseArgs',
  'Node.js Script Runner: node --run test',
  `Node.js Native Glob: const { glob } = require('node:fs')`,
];

const selectedCells = ref(new Set<number>());

const progress = computed(() => {
  return (selectedCells.value.size / placeholders.length) * 100;
});

const toggleCell = (index: number) => {
  if (selectedCells.value.has(index)) {
    selectedCells.value.delete(index);
  } else {
    selectedCells.value.add(index);
  }
  // Create a new Set to trigger reactivity
  selectedCells.value = new Set(selectedCells.value);
};
</script>

<template>  
<div>

    <!-- Progress Gauge -->
    <div class="sticky top-10 sm:top-10 z-10 mb-4 mt-4">
      <div class="rounded-xl p-6 backdrop-blur-sm shadow-lg border border-white/10 bg-slate-800">
        <div class="flex items-center justify-between mb-2">
          <span class=" text-white font-medium"># of modern Node.js features collected</span>
          <span class=" text-white font-bold">{{ selectedCells.size }} / {{ placeholders.length }} 🐢</span>
        </div>
        <div class="relative h-4 rounded-full overflow-hidden">
          <div
            class="absolute top-0 left-0 h-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-500 ease-out rounded-sm"
            :style="{ width: `${progress}%` }"
          ></div>
          <div
            class="absolute top-0 h-full w-2 bg-gray-500 dark:bg-white shadow-lg transform transition-all duration-500 rounded-sm"
            :style="{ 
              left: `${progress}%`,
              transform: `translateX(-50%) ${progress === 0 ? 'scale(0)' : 'scale(1)'}`,
            }"
          ></div>
        </div>
      </div>
    </div>


  <div class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 flex-wrap gap-4 mx-4">
    <button 
      v-for="(text, index) in placeholders" 
      :key="index" 
      @click="toggleCell(index)" 
      class="aspect-square p-2 rounded-lg text-[10px] sm:text-xs lg:text-sm shadow-md transition-all duration-200 transform hover:scale-102 active:scale-98" 
      :class="[selectedCells.has(index) ? 'bg-green-400 dark:text-white font-bold' : 'bg-slate-100 hover:bg-gray-200 dark:bg-white font-bold dark:hover:bg-gray-300 dark:text-black']">
      <div class="h-full w-full flex items-center justify-center text-center">
        {{ text }}
      </div>
    </button>
  </div>

</div>
</template>

<style scoped>
.scale-102 {
  --tw-scale-x: 1.02;
  --tw-scale-y: 1.02;
}
.scale-98 {
  --tw-scale-x: 0.98;
  --tw-scale-y: 0.98;
}
</style>