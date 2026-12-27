import { snapshot, save } from './snapshot.mjs'
import { root, read } from './data.mjs'
const { modes, delivery } = read('release')
const { dir, current, inputs } = await snapshot(modes, delivery)
save(
  root + '.work/gap/preview.json',
  JSON.stringify({ dir, current, inputs, modes, delivery, previous: {}, legacy: {} }),
)
console.log(dir)
