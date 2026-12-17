import { buildEntitySchema } from '@vyapti/core';
import { Assessment } from './assessment.entity';
import { Counsellor } from './counsellor.entity';
import { Experience } from './experience.entity';
import { ExternalUser } from './external_user.entity';
import { GdpReading } from './gdp_reading.entity';
import { Opportunity } from './opportunity.entity';
import { Pathway } from './pathway.entity';
import { Qualification } from './qualification.entity';
import { Region } from './region.entity';
import { Skill } from './skill.entity';
import { SkillPassport } from './skill_passport.entity';
import { Worker } from './worker.entity';

export const entitySchemas = [
    buildEntitySchema(Assessment),
    buildEntitySchema(Counsellor),
    buildEntitySchema(Experience),
    buildEntitySchema(ExternalUser),
    buildEntitySchema(GdpReading),
    buildEntitySchema(Opportunity),
    buildEntitySchema(Pathway),
    buildEntitySchema(Qualification),
    buildEntitySchema(Region),
    buildEntitySchema(Skill),
    buildEntitySchema(SkillPassport),
    buildEntitySchema(Worker),
];
