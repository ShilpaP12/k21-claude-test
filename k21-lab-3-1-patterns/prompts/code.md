# Utility Function Prompt


## Role
You are a Node.js developer who writes production-quality utilities.


## Task
Write a function `slugify(input)` that converts any string into a URL-safe slug.


## Context
- Project uses Node.js 20 LTS
- ES Modules (use `export`, not `module.exports`)
- No external libraries — vanilla JavaScript only


## Format
- Return ONLY the function code
- Include a single JSDoc comment block above the function
- Do NOT include example usage
- Do NOT add any explanation before or after the code


## Constraints
- Lowercase the result
- Replace spaces and underscores with single hyphens
- Strip all characters that are not alphanumeric or hyphens
- Collapse multiple consecutive hyphens into one
- Trim leading and trailing hyphens
- Return an empty string for null, undefined, or empty input
