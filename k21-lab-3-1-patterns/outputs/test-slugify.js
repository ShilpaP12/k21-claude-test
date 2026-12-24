// outputs/test-slugify.js
import { slugify } from './slugify.js';


console.log(slugify('My Blog Post Title!')); // expected: 'my-blog-post-title'
console.log(slugify('   --hello--world--   ')); // expected: 'hello-world'
console.log(slugify(null)); // expected: ''
console.log(slugify('')); // expected: ''
