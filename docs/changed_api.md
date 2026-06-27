# Topic and Difficulty Soft Deprecation API Impact

Date: 2026-06-21
Branch: `Fix-codex`
Validation: `npm run build` and focused service specs pass

## Goal

Soft-deprecate Topic and Difficulty behavior without database/schema removal.

Important compatibility decision:
- Deprecated request fields are still accepted where DTO validation would otherwise reject old clients.
- Services ignore deprecated topic/difficulty filters and assignment fields.
- Selector/list endpoints return empty topic/difficulty arrays instead of failing.
- Entity classes, DB columns, and repositories remain for a later hard-removal migration.

## Files Changed

1. `src/questions/questions.service.ts`
   - CSV import no longer creates or assigns `Topic` or `Difficulty`.
   - `GET /questions/all` ignores `topic` and `difficulty` query params.
   - `GET /questions/all` returns each question with `topic: null` and `difficulty: null`.
   - `GET /questions/categories-and-topics` returns `topics: []` and `difficulties: []`.
   - `GET /questions/:id` returns `topic: null` and `difficulty: null`.
   - `PATCH /questions/:id` accepts but ignores `topicId` and `difficultyId`.

2. `src/practice/practice.service.ts`
   - `POST /practice/sessions` accepts but ignores `topic_id` and `difficulty_id`.
   - `GET /practice/setup` returns `difficulty_levels: []`.
   - `GET /practice/topics` returns `topics: []`.
   - `GET /practice/exams` accepts but ignores `topic_id` and `difficulty_id`.
   - Practice session question selection no longer applies topic/difficulty filters.

3. `src/exam/exam.service.ts`
   - `POST /exam/create` accepts but ignores `topicId`.
   - New exams no longer auto-assign the most frequent question topic.
   - `GET /exam/all` accepts but ignores `topic` and `difficulty` query params.
   - `GET /exam/all` returns exams with `topic: null`.
   - `PATCH /exam/:id/details` accepts but ignores `topicId`.

4. `src/library/dto/create-library-material.dto.ts`
   - `topic_id` changed from required to optional.
   - Kept in DTO so older clients do not fail global `ValidationPipe` whitelist validation.

5. `src/library/library.service.ts`
   - `POST /library/create` accepts but ignores `topic_id`.
   - Library material creation validates only category, not topic.
   - `GET /library/search` returns `trending_topics: []`.
   - Admin material listing accepts but ignores `topic_id`.
   - `PATCH /library/:id` accepts but ignores `topic_id`.
   - Library analytics returns `most_viewed_topics: []`.
   - Library categories/topics selector returns `topics: []`.

6. `src/admin-report/question-performance/question-performance.service.ts`
   - Admin question performance queries no longer join or group by `Topic` or `Difficulty`.
   - Engagement graph keeps the legacy `topic`/`difficulty` response keys for compatibility, but `topic` is category-based and `difficulty` is `null`.
   - Hardest/easiest question reports no longer filter by difficulty levels, so they still return data for questions created after difficulty is no longer assigned.

7. `src/admin-report/student-performance/student-performance.service.ts`
   - Student performance stats no longer calculate highest/lowest scoring rows from `exam.topic`.
   - The existing `highest_scoring_topic` and `lowest_scoring_topic` response keys are kept for compatibility, but their labels now come from exam category data.

## Affected APIs

### Questions

- `POST /questions/upload`
  - Changed: CSV `topic` and `difficulty` columns are ignored.
  - Result: Imported questions are saved without topic/difficulty assignment.

- `GET /questions/all`
  - Changed: `topic` and `difficulty` query params are ignored.
  - Response: question objects expose `topic: null`, `difficulty: null`.

- `GET /questions/categories-and-topics`
  - Changed: returns empty topic/difficulty lists.
  - Response shape stays compatible: `{ categories, topics: [], difficulties: [], licenses }`.

- `GET /questions/:id`
  - Changed: response detail hides topic/difficulty.
  - Response: `data.topic = null`, `data.difficulty = null`.

- `PATCH /questions/:id`
  - Changed: `topicId` and `difficultyId` are accepted but ignored.
  - Other fields still update normally.

### Practice

- `GET /practice/setup`
  - Changed: difficulty selector list removed.
  - Response: `difficulty_levels: []`.

- `GET /practice/topics`
  - Changed: topic selector list removed.
  - Response: `{ topics: [] }`.

- `GET /practice/exams`
  - Changed: `topic_id` and `difficulty_id` query params are ignored.
  - Response: exam cards expose `topic: null`.

- `POST /practice/sessions`
  - Changed: `topic_id` and `difficulty_id` body fields are accepted but ignored.
  - Question selection can still filter by category/license/exam.

### Exam

- `POST /exam/create`
  - Changed: `topicId` is accepted but ignored.
  - New exams are created without topic assignment.

- `GET /exam/all`
  - Changed: `topic` and `difficulty` query params are ignored.
  - Response: exam objects expose `topic: null`.

- `PATCH /exam/:id/details`
  - Changed: `topicId` is accepted but ignored.

### Library

- `POST /library/create`
  - Changed: `topic_id` is optional and ignored.
  - Category is still required.

- `GET /library/search`
  - Changed: topic suggestions removed.
  - Response: `trending_topics: []`.

- Admin library material list endpoint
  - Changed: `topic_id` query param is accepted but ignored.

- `PATCH /library/:id`
  - Changed: `topic_id` is accepted but ignored.

- Library analytics endpoint
  - Changed: topic analytics removed.
  - Response: `most_viewed_topics: []`.

- Library categories/topics selector endpoint
  - Changed: topics removed.
  - Response: `{ categories, topics: [] }`.

### Admin Reports

- `GET /admin-report/question-performance/engagement-graph`
  - Changed: no longer joins or groups by topic/difficulty.
  - Response shape stays compatible: each graph point still has `topic` and `difficulty`, but `topic` is category-based and `difficulty: null`.

- `GET /admin-report/question-performance/hardest`
  - Changed: no longer requires `difficulty = Advanced`.
  - Result: returns the lowest-accuracy questions across all categories, including new questions without difficulty assignment.

- `GET /admin-report/question-performance/easiest`
  - Changed: no longer requires `difficulty IN (Easy, Intermediate)`.
  - Result: returns the highest-accuracy questions across all categories, including new questions without difficulty assignment.

- `GET /admin-report/student-performance/stats`
  - Changed: highest/lowest scoring data no longer depends on `exam.topic`.
  - Response shape stays compatible: `highest_scoring_topic` and `lowest_scoring_topic` keys remain, but names are category labels.

## Not Done Yet

Hard-removal is intentionally not done in this phase:
- No migration created.
- No DB columns dropped.
- No `topics` or `difficulties` table dropped.
- Entity relations remain in `Question`, `Exam`, `LibraryMaterial`, and `PracticeSession`.
- Topic/difficulty delete endpoints in `QuestionsController` still exist and still call existing service delete methods.
- Admin report endpoint response keys still contain legacy `topic`/`difficulty` names in a few places for current frontend compatibility, but the active analytics logic no longer depends on Topic/Difficulty records.

## Validation

- Ran: `npm run build`
- Result: passed
- Ran: `npm test -- exam.service.spec.ts questions.service.spec.ts library.service.spec.ts`
- Result: passed
- Ran: `npm test`
- Result: failed on existing unrelated baseline specs with missing Nest test providers and the `app.controller.spec.ts` `"Hello World!"` expectation mismatch.
