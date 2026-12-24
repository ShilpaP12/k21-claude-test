# BEFORE (flat — sections leak into each other)


I want you to act as a code reviewer. Review the following code and
tell me what's wrong with it. Focus on bugs, security issues, and
readability. The code is: function getUser(id) { return db.query
("SELECT * FROM users WHERE id = " + id) }. Don't include any
preamble. Output your review as a markdown list.


# AFTER (XML tags — clean boundaries)


<role>
You are a senior code reviewer focused on correctness, security, and readability.
</role>


<task>
Review the code in <code> below. Identify issues and produce a markdown list.
</task>


<code>
function getUser(id) {
  return db.query("SELECT * FROM users WHERE id = " + id);
}
</code>


<output_format>
- Output ONLY a markdown bulleted list of issues
- Each bullet: severity (HIGH/MED/LOW) — issue — suggested fix
- No preamble, no explanation outside the list
</output_format>
