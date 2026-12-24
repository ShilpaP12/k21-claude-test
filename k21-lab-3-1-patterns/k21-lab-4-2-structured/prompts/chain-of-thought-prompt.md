<task>
Should we use PostgreSQL or MongoDB for storing user activity logs (page views, button clicks)? Volume: ~50 million events per day. Read pattern: aggregations and time-series queries.
</task>


<thinking_process>
Before answering, work through this in order:
1. List the key requirements (volume, read pattern, query types).
2. For each requirement, evaluate PostgreSQL strengths and weaknesses.
3. For each requirement, evaluate MongoDB strengths and weaknesses.
4. Consider whether either of them is the IDEAL choice, or if a third option (e.g., a time-series database) would be better.
5. Make your recommendation, weighing the trade-offs.
</thinking_process>


<output_format>
Wrap your reasoning in <reasoning>...</reasoning>.
Then output the final recommendation in <recommendation>...</recommendation>.
</output_format>
