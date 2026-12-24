What it does

slugify converts any string rcases the input, replaces
tion headings, in this order:
  ### What it does
  ### Installation

  ### Edge cases


  Each section: 2-4 sentences max, plus one code example where relevant.


  ## Constraints
  - No marketing language (no )

  - Code examples must be runnable as-is
  - Total length under 300 wor

What it does

slugify converts any string into a URL-safe slug. It lowercases the input, replaces
spaces and underscores with ric characters, collapsesims leading/trailing hyphens.

Installation and targets Node.js 20 LTS with ES Modules.

import { slugify } from './s

Usage

Call slugify with any string

import { slugify } from './slugify.js';

tle!'); // 'my-blog-post-title'
slugify('  --hello--world--  '); // 'hello-world'



null, undefined, and '' all tirely of non-alphanumericalso return '', since every character is stripped before trimming.

slugify(null); // ''
slugify(undefined); // ''
