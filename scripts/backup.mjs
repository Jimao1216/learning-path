import { createStore } from '../server/api.mjs';
const file = createStore().backup('manual');
console.log(file ? `Backup written: ${file}` : 'No learner data yet — nothing to back up.');
