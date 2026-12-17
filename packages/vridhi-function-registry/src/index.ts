import type {
    FunctionDefinition,
    RegisteredFunction,
} from '@vyapti/core/function-library';
import {
    analyse_skill_gap,
    analyseSkillGapDefinition,
    build_dependent_pathways,
    build_opportunity_from_pathway,
    build_pathway_from_gap,
    list_worker_nsqf_roles,
    listWorkerNsqfRolesDefinition,
    attach_foreign_key,
    attachForeignKeyDefinition,
    build_pathway_steps,
    build_skill_passport,
    buildDependentPathwaysDefinition,
    buildOpportunityFromPathwayDefinition,
    buildPathwayFromGapDefinition,
    buildPathwayStepsDefinition,
    buildSkillPassportDefinition,
    score_psychometric_assessment,
    scorePsychometricAssessmentDefinition,
} from './functions/vridhi_career_functions.js';
import {
    build_one_worker_pathway,
    buildOneWorkerPathwayDefinition,
    choose_dependent_pathway,
    chooseDependentPathwayDefinition,
    finalise_dependent_pathway,
    finalise_worker_pathway,
    finaliseDependentPathwayDefinition,
    finaliseWorkerPathwayDefinition,
    find_worker_by_phone,
    findWorkerByPhoneDefinition,
    read_counsellor_caseload,
    read_worker_career,
    readCounsellorCaseloadDefinition,
    readWorkerCareerDefinition,
    save_dependent_assessment,
    reset_worker_assessment,
    resetWorkerAssessmentDefinition,
    score_saved_worker_assessment,
    scoreSavedWorkerAssessmentDefinition,
    save_worker_assessment_score,
    saveDependentAssessmentDefinition,
    saveWorkerAssessmentScoreDefinition,
} from './functions/vridhi_career_api.js';

export const functionRegistry = {
    attach_foreign_key: {
        definition: attachForeignKeyDefinition,
        execute: (args: Record<string, unknown>) =>
            attach_foreign_key({
                records: args.records as Record<string, unknown>[],
                entity_name: String(args.entity_name),
                dataSource: args.dataSource as {
                    query: (sql: string) => Promise<unknown>;
                },
                key_field: String(args.key_field),
                foreign_key_field: String(args.foreign_key_field),
            }),
    },
    build_skill_passport: {
        definition: buildSkillPassportDefinition,
        execute: (args: Record<string, unknown>) =>
            build_skill_passport({
                records: args.records as Record<string, unknown>[],
                skills: args.skills as Record<string, unknown>[],
                experiences: args.experiences as Record<string, unknown>[],
                qualifications: args.qualifications as Record<
                    string,
                    unknown
                >[],
            }),
    },
    analyse_skill_gap: {
        definition: analyseSkillGapDefinition,
        execute: (args: Record<string, unknown>) =>
            analyse_skill_gap({
                goals: args.goals as Record<string, unknown>[],
                passports: args.passports as Record<string, unknown>[],
                role_requirements: args.role_requirements,
            }),
    },
    build_pathway_from_gap: {
        definition: buildPathwayFromGapDefinition,
        execute: (args: Record<string, unknown>) =>
            build_pathway_from_gap({
                records: args.records as Record<string, unknown>[],
                qualifications: args.qualifications as Record<
                    string,
                    unknown
                >[],
                counsellors: args.counsellors as Record<string, unknown>[],
                assessment_results: Array.isArray(args.assessment_results)
                    ? (args.assessment_results as Record<string, unknown>[])
                    : undefined,
                goals: Array.isArray(args.goals)
                    ? (args.goals as Record<string, unknown>[])
                    : undefined,
            }),
    },
    list_worker_nsqf_roles: {
        definition: listWorkerNsqfRolesDefinition,
        execute: (args: Record<string, unknown>) =>
            list_worker_nsqf_roles({
                worker_id: args.worker_id,
                workers: args.workers as Record<string, unknown>[],
                assessment_results: args.assessment_results as Record<
                    string,
                    unknown
                >[],
                qualifications: args.qualifications as Record<
                    string,
                    unknown
                >[],
            }),
    },
    find_worker_by_phone: {
        definition: findWorkerByPhoneDefinition,
        execute: (args: Record<string, unknown>) =>
            find_worker_by_phone({
                workers: args.workers as Record<string, unknown>[],
                phone: args.phone,
            }),
    },
    save_worker_assessment_score: {
        definition: saveWorkerAssessmentScoreDefinition,
        execute: (args: Record<string, unknown>) =>
            save_worker_assessment_score({
                dataSource: args.dataSource as import('typeorm').DataSource,
                worker_id: args.worker_id,
                answers: args.answers,
            }),
    },
    reset_worker_assessment: {
        definition: resetWorkerAssessmentDefinition,
        execute: (args: Record<string, unknown>) =>
            reset_worker_assessment({
                dataSource: args.dataSource as import('typeorm').DataSource,
                worker_id: args.worker_id,
            }),
    },
    score_saved_worker_assessment: {
        definition: scoreSavedWorkerAssessmentDefinition,
        execute: (args: Record<string, unknown>) =>
            score_saved_worker_assessment({
                dataSource: args.dataSource as import('typeorm').DataSource,
                worker_id: args.worker_id,
            }),
    },
    build_one_worker_pathway: {
        definition: buildOneWorkerPathwayDefinition,
        execute: (args: Record<string, unknown>) =>
            build_one_worker_pathway({
                dataSource: args.dataSource as import('typeorm').DataSource,
                worker_id: args.worker_id,
                goal: args.goal,
                nsqf_qualification_id: args.nsqf_qualification_id,
            }),
    },
    read_worker_career: {
        definition: readWorkerCareerDefinition,
        execute: (args: Record<string, unknown>) =>
            read_worker_career({
                dataSource: args.dataSource as import('typeorm').DataSource,
                worker_id: args.worker_id,
            }),
    },
    save_dependent_assessment: {
        definition: saveDependentAssessmentDefinition,
        execute: (args: Record<string, unknown>) =>
            save_dependent_assessment({
                dataSource: args.dataSource as import('typeorm').DataSource,
                dependent_id: args.dependent_id,
                answers: args.answers,
            }),
    },
    choose_dependent_pathway: {
        definition: chooseDependentPathwayDefinition,
        execute: (args: Record<string, unknown>) =>
            choose_dependent_pathway({
                dataSource: args.dataSource as import('typeorm').DataSource,
                dependent_id: args.dependent_id,
                pathway_kind: args.pathway_kind,
            }),
    },
    read_counsellor_caseload: {
        definition: readCounsellorCaseloadDefinition,
        execute: (args: Record<string, unknown>) =>
            read_counsellor_caseload({
                dataSource: args.dataSource as import('typeorm').DataSource,
                counsellor_id: args.counsellor_id,
            }),
    },
    finalise_worker_pathway: {
        definition: finaliseWorkerPathwayDefinition,
        execute: (args: Record<string, unknown>) =>
            finalise_worker_pathway({
                dataSource: args.dataSource as import('typeorm').DataSource,
                worker_pathway_id: args.worker_pathway_id,
            }),
    },
    finalise_dependent_pathway: {
        definition: finaliseDependentPathwayDefinition,
        execute: (args: Record<string, unknown>) =>
            finalise_dependent_pathway({
                dataSource: args.dataSource as import('typeorm').DataSource,
                dependent_pathway_id: args.dependent_pathway_id,
            }),
    },
    build_pathway_steps: {
        definition: buildPathwayStepsDefinition,
        execute: (args: Record<string, unknown>) =>
            build_pathway_steps({
                records: args.records as Record<string, unknown>[],
                parent_id_field:
                    typeof args.parent_id_field === 'string'
                        ? args.parent_id_field
                        : undefined,
            }),
    },
    score_psychometric_assessment: {
        definition: scorePsychometricAssessmentDefinition,
        execute: (args: Record<string, unknown>) =>
            score_psychometric_assessment({
                records: args.records as Record<string, unknown>[],
                owner_id_field:
                    typeof args.owner_id_field === 'string'
                        ? args.owner_id_field
                        : undefined,
                assessment_id_field:
                    typeof args.assessment_id_field === 'string'
                        ? args.assessment_id_field
                        : undefined,
            }),
    },
    build_dependent_pathways: {
        definition: buildDependentPathwaysDefinition,
        execute: (args: Record<string, unknown>) =>
            build_dependent_pathways({
                records: args.records as Record<string, unknown>[],
                qualifications: args.qualifications as Record<
                    string,
                    unknown
                >[],
                counsellors: args.counsellors as Record<string, unknown>[],
                dependents: Array.isArray(args.dependents)
                    ? (args.dependents as Record<string, unknown>[])
                    : undefined,
                workers: Array.isArray(args.workers)
                    ? (args.workers as Record<string, unknown>[])
                    : undefined,
            }),
    },
    build_opportunity_from_pathway: {
        definition: buildOpportunityFromPathwayDefinition,
        execute: (args: Record<string, unknown>) =>
            build_opportunity_from_pathway({
                records: args.records as Record<string, unknown>[],
                parent_id_field:
                    typeof args.parent_id_field === 'string'
                        ? args.parent_id_field
                        : undefined,
            }),
    },
} satisfies Record<string, RegisteredFunction>;

function definitionOf(entry: RegisteredFunction): FunctionDefinition {
    return entry.definition;
}

export const functionDefinitions: FunctionDefinition[] =
    Object.values(functionRegistry).map(definitionOf);

export {
    analyse_skill_gap,
    analyseSkillGapDefinition,
    build_dependent_pathways,
    build_opportunity_from_pathway,
    build_pathway_from_gap,
    list_worker_nsqf_roles,
    listWorkerNsqfRolesDefinition,
    attach_foreign_key,
    attachForeignKeyDefinition,
    build_pathway_steps,
    build_skill_passport,
    buildDependentPathwaysDefinition,
    buildOpportunityFromPathwayDefinition,
    buildPathwayFromGapDefinition,
    buildPathwayStepsDefinition,
    buildSkillPassportDefinition,
    score_psychometric_assessment,
    scorePsychometricAssessmentDefinition,
    build_one_worker_pathway,
    buildOneWorkerPathwayDefinition,
    choose_dependent_pathway,
    chooseDependentPathwayDefinition,
    finalise_dependent_pathway,
    finalise_worker_pathway,
    finaliseDependentPathwayDefinition,
    finaliseWorkerPathwayDefinition,
    find_worker_by_phone,
    findWorkerByPhoneDefinition,
    read_counsellor_caseload,
    read_worker_career,
    readCounsellorCaseloadDefinition,
    readWorkerCareerDefinition,
    save_dependent_assessment,
    reset_worker_assessment,
    resetWorkerAssessmentDefinition,
    score_saved_worker_assessment,
    scoreSavedWorkerAssessmentDefinition,
    save_worker_assessment_score,
    saveDependentAssessmentDefinition,
    saveWorkerAssessmentScoreDefinition,
};
