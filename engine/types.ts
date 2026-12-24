/** Draft only: types do not change the legacy runtime or register globals. */
export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };
export type JsonObject = Record<string, JsonValue>;

/** Existing facade: no getExamMetadata or full ALL_TOPICS getter. */
export interface SukaphaStateAccessContract {
  readonly getCurrentView: () => string;
  readonly getActiveThemeId: () => string;
  readonly getLastApscMainsPaper: () => string | null;
  readonly getProgressSnapshot: () => JsonObject;
  readonly getPreQuizAttemptsSnapshot: () => JsonValue;
  readonly getThemeDefinitions: () => JsonValue;
  readonly getTopicCount: () => number;
  readonly getQuestionCount: () => number;
}

/** Subject identifiers are data-defined, not asserted to be a verified closed set. */
export type SubjectId = string;
export type TopicId = string;
export type MicrotopicId = string;
export type CompetencyId = string;
export type QuestionId = string;
export type LearnerId = string;

export interface Competency {
  readonly id: CompetencyId;
  readonly microtopicId: MicrotopicId;
  readonly title: string;
  readonly prerequisiteIds: readonly CompetencyId[];
}
export interface Microtopic {
  readonly id: MicrotopicId;
  readonly topicId: TopicId;
  readonly title: string;
  readonly competencies: readonly Competency[];
}
export interface Topic {
  readonly id: TopicId;
  readonly subjectId: SubjectId;
  readonly title: string;
  readonly microtopics: readonly Microtopic[];
}
export interface SubjectTaxonomy {
  readonly subjectId: SubjectId;
  readonly version: string;
  readonly topics: readonly Topic[];
}
export interface QuestionCompetencyLink {
  readonly questionId: QuestionId;
  readonly competencyIds: readonly CompetencyId[];
}
export interface BktParameters {
  readonly pL0: number;
  readonly pT: number;
  readonly pG: number;
  readonly pS: number;
}
export interface BktObservation {
  readonly questionId: QuestionId;
  readonly competencyId: CompetencyId;
  readonly correct: boolean;
}
export interface MasteryEstimate {
  readonly learnerId: LearnerId;
  readonly competencyId: CompetencyId;
  readonly pLearned: number;
  readonly observations: number;
}
export interface AssessmentEngineInput {
  readonly learnerId: LearnerId;
  readonly taxonomy: SubjectTaxonomy;
  readonly questionLinks: readonly QuestionCompetencyLink[];
  readonly observations: readonly BktObservation[];
  readonly parametersByCompetency: Readonly<Record<CompetencyId, BktParameters>>;
}
export interface AssessmentEngineOutput {
  readonly estimates: readonly MasteryEstimate[];
  readonly engineVersion: string;
}
export interface AssessmentEngine {
  evaluate(input: AssessmentEngineInput): AssessmentEngineOutput;
}
