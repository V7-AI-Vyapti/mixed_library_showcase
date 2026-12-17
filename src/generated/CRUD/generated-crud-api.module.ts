import { Module } from '@nestjs/common';
import {
    CreateAssessmentController,
    CreateAssessmentService,
} from '@generated-crud/assessment/create_assessment.api';
import {
    CreateCounsellorController,
    CreateCounsellorService,
} from '@generated-crud/counsellor/create_counsellor.api';
import {
    CreateExperienceController,
    CreateExperienceService,
} from '@generated-crud/experience/create_experience.api';
import {
    CreateExternalUserController,
    CreateExternalUserService,
} from '@generated-crud/external_user/create_external_user.api';
import {
    CreateGdpReadingController,
    CreateGdpReadingService,
} from '@generated-crud/gdp_reading/create_gdp_reading.api';
import {
    CreateOpportunityController,
    CreateOpportunityService,
} from '@generated-crud/opportunity/create_opportunity.api';
import {
    CreatePathwayController,
    CreatePathwayService,
} from '@generated-crud/pathway/create_pathway.api';
import {
    CreateQualificationController,
    CreateQualificationService,
} from '@generated-crud/qualification/create_qualification.api';
import {
    CreateRegionController,
    CreateRegionService,
} from '@generated-crud/region/create_region.api';
import {
    CreateSkillController,
    CreateSkillService,
} from '@generated-crud/skill/create_skill.api';
import {
    CreateSkillPassportController,
    CreateSkillPassportService,
} from '@generated-crud/skill_passport/create_skill_passport.api';
import {
    CreateWorkerController,
    CreateWorkerService,
} from '@generated-crud/worker/create_worker.api';
import {
    DeleteAssessmentController,
    DeleteAssessmentService,
} from '@generated-crud/assessment/delete_assessment.api';
import {
    DeleteCounsellorController,
    DeleteCounsellorService,
} from '@generated-crud/counsellor/delete_counsellor.api';
import {
    DeleteExperienceController,
    DeleteExperienceService,
} from '@generated-crud/experience/delete_experience.api';
import {
    DeleteExternalUserController,
    DeleteExternalUserService,
} from '@generated-crud/external_user/delete_external_user.api';
import {
    DeleteGdpReadingController,
    DeleteGdpReadingService,
} from '@generated-crud/gdp_reading/delete_gdp_reading.api';
import {
    DeleteOpportunityController,
    DeleteOpportunityService,
} from '@generated-crud/opportunity/delete_opportunity.api';
import {
    DeletePathwayController,
    DeletePathwayService,
} from '@generated-crud/pathway/delete_pathway.api';
import {
    DeleteQualificationController,
    DeleteQualificationService,
} from '@generated-crud/qualification/delete_qualification.api';
import {
    DeleteRegionController,
    DeleteRegionService,
} from '@generated-crud/region/delete_region.api';
import {
    DeleteSkillController,
    DeleteSkillService,
} from '@generated-crud/skill/delete_skill.api';
import {
    DeleteSkillPassportController,
    DeleteSkillPassportService,
} from '@generated-crud/skill_passport/delete_skill_passport.api';
import {
    DeleteWorkerController,
    DeleteWorkerService,
} from '@generated-crud/worker/delete_worker.api';
import {
    ListAssessmentController,
    ListAssessmentService,
} from '@generated-crud/assessment/list_assessment.api';
import {
    ListCounsellorController,
    ListCounsellorService,
} from '@generated-crud/counsellor/list_counsellor.api';
import {
    ListExperienceController,
    ListExperienceService,
} from '@generated-crud/experience/list_experience.api';
import {
    ListExternalUserController,
    ListExternalUserService,
} from '@generated-crud/external_user/list_external_user.api';
import {
    ListGdpReadingController,
    ListGdpReadingService,
} from '@generated-crud/gdp_reading/list_gdp_reading.api';
import {
    ListOpportunityController,
    ListOpportunityService,
} from '@generated-crud/opportunity/list_opportunity.api';
import {
    ListPathwayController,
    ListPathwayService,
} from '@generated-crud/pathway/list_pathway.api';
import {
    ListQualificationController,
    ListQualificationService,
} from '@generated-crud/qualification/list_qualification.api';
import {
    ListRegionController,
    ListRegionService,
} from '@generated-crud/region/list_region.api';
import {
    ListSkillController,
    ListSkillService,
} from '@generated-crud/skill/list_skill.api';
import {
    ListSkillPassportController,
    ListSkillPassportService,
} from '@generated-crud/skill_passport/list_skill_passport.api';
import {
    ListWorkerController,
    ListWorkerService,
} from '@generated-crud/worker/list_worker.api';
import {
    UpdateAssessmentController,
    UpdateAssessmentService,
} from '@generated-crud/assessment/update_assessment.api';
import {
    UpdateCounsellorController,
    UpdateCounsellorService,
} from '@generated-crud/counsellor/update_counsellor.api';
import {
    UpdateExperienceController,
    UpdateExperienceService,
} from '@generated-crud/experience/update_experience.api';
import {
    UpdateExternalUserController,
    UpdateExternalUserService,
} from '@generated-crud/external_user/update_external_user.api';
import {
    UpdateGdpReadingController,
    UpdateGdpReadingService,
} from '@generated-crud/gdp_reading/update_gdp_reading.api';
import {
    UpdateOpportunityController,
    UpdateOpportunityService,
} from '@generated-crud/opportunity/update_opportunity.api';
import {
    UpdatePathwayController,
    UpdatePathwayService,
} from '@generated-crud/pathway/update_pathway.api';
import {
    UpdateQualificationController,
    UpdateQualificationService,
} from '@generated-crud/qualification/update_qualification.api';
import {
    UpdateRegionController,
    UpdateRegionService,
} from '@generated-crud/region/update_region.api';
import {
    UpdateSkillController,
    UpdateSkillService,
} from '@generated-crud/skill/update_skill.api';
import {
    UpdateSkillPassportController,
    UpdateSkillPassportService,
} from '@generated-crud/skill_passport/update_skill_passport.api';
import {
    UpdateWorkerController,
    UpdateWorkerService,
} from '@generated-crud/worker/update_worker.api';
import {
    ViewAssessmentController,
    ViewAssessmentService,
} from '@generated-crud/assessment/view_assessment.api';
import {
    ViewCounsellorController,
    ViewCounsellorService,
} from '@generated-crud/counsellor/view_counsellor.api';
import {
    ViewExperienceController,
    ViewExperienceService,
} from '@generated-crud/experience/view_experience.api';
import {
    ViewExternalUserController,
    ViewExternalUserService,
} from '@generated-crud/external_user/view_external_user.api';
import {
    ViewGdpReadingController,
    ViewGdpReadingService,
} from '@generated-crud/gdp_reading/view_gdp_reading.api';
import {
    ViewOpportunityController,
    ViewOpportunityService,
} from '@generated-crud/opportunity/view_opportunity.api';
import {
    ViewPathwayController,
    ViewPathwayService,
} from '@generated-crud/pathway/view_pathway.api';
import {
    ViewQualificationController,
    ViewQualificationService,
} from '@generated-crud/qualification/view_qualification.api';
import {
    ViewRegionController,
    ViewRegionService,
} from '@generated-crud/region/view_region.api';
import {
    ViewSkillController,
    ViewSkillService,
} from '@generated-crud/skill/view_skill.api';
import {
    ViewSkillPassportController,
    ViewSkillPassportService,
} from '@generated-crud/skill_passport/view_skill_passport.api';
import {
    ViewWorkerController,
    ViewWorkerService,
} from '@generated-crud/worker/view_worker.api';

@Module({
    controllers: [
        CreateAssessmentController,
        CreateCounsellorController,
        CreateExperienceController,
        CreateExternalUserController,
        CreateGdpReadingController,
        CreateOpportunityController,
        CreatePathwayController,
        CreateQualificationController,
        CreateRegionController,
        CreateSkillController,
        CreateSkillPassportController,
        CreateWorkerController,
        DeleteAssessmentController,
        DeleteCounsellorController,
        DeleteExperienceController,
        DeleteExternalUserController,
        DeleteGdpReadingController,
        DeleteOpportunityController,
        DeletePathwayController,
        DeleteQualificationController,
        DeleteRegionController,
        DeleteSkillController,
        DeleteSkillPassportController,
        DeleteWorkerController,
        ListAssessmentController,
        ListCounsellorController,
        ListExperienceController,
        ListExternalUserController,
        ListGdpReadingController,
        ListOpportunityController,
        ListPathwayController,
        ListQualificationController,
        ListRegionController,
        ListSkillController,
        ListSkillPassportController,
        ListWorkerController,
        UpdateAssessmentController,
        UpdateCounsellorController,
        UpdateExperienceController,
        UpdateExternalUserController,
        UpdateGdpReadingController,
        UpdateOpportunityController,
        UpdatePathwayController,
        UpdateQualificationController,
        UpdateRegionController,
        UpdateSkillController,
        UpdateSkillPassportController,
        UpdateWorkerController,
        ViewAssessmentController,
        ViewCounsellorController,
        ViewExperienceController,
        ViewExternalUserController,
        ViewGdpReadingController,
        ViewOpportunityController,
        ViewPathwayController,
        ViewQualificationController,
        ViewRegionController,
        ViewSkillController,
        ViewSkillPassportController,
        ViewWorkerController,
    ],
    providers: [
        CreateAssessmentService,
        CreateCounsellorService,
        CreateExperienceService,
        CreateExternalUserService,
        CreateGdpReadingService,
        CreateOpportunityService,
        CreatePathwayService,
        CreateQualificationService,
        CreateRegionService,
        CreateSkillService,
        CreateSkillPassportService,
        CreateWorkerService,
        DeleteAssessmentService,
        DeleteCounsellorService,
        DeleteExperienceService,
        DeleteExternalUserService,
        DeleteGdpReadingService,
        DeleteOpportunityService,
        DeletePathwayService,
        DeleteQualificationService,
        DeleteRegionService,
        DeleteSkillService,
        DeleteSkillPassportService,
        DeleteWorkerService,
        ListAssessmentService,
        ListCounsellorService,
        ListExperienceService,
        ListExternalUserService,
        ListGdpReadingService,
        ListOpportunityService,
        ListPathwayService,
        ListQualificationService,
        ListRegionService,
        ListSkillService,
        ListSkillPassportService,
        ListWorkerService,
        UpdateAssessmentService,
        UpdateCounsellorService,
        UpdateExperienceService,
        UpdateExternalUserService,
        UpdateGdpReadingService,
        UpdateOpportunityService,
        UpdatePathwayService,
        UpdateQualificationService,
        UpdateRegionService,
        UpdateSkillService,
        UpdateSkillPassportService,
        UpdateWorkerService,
        ViewAssessmentService,
        ViewCounsellorService,
        ViewExperienceService,
        ViewExternalUserService,
        ViewGdpReadingService,
        ViewOpportunityService,
        ViewPathwayService,
        ViewQualificationService,
        ViewRegionService,
        ViewSkillService,
        ViewSkillPassportService,
        ViewWorkerService,
    ],
})
export class GeneratedCrudApiModule {}
