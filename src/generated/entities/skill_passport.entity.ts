import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class SkillPassport extends CustomTypeormEntityBase {
    static tableName = 'skill_passport';
    skill_passport_id = CustomTypeormFields.AutoPK({
        db_column: 'skill_passport_id',
    });
    source = CustomTypeormFields.CharacterString({ db_column: 'source' });
    trade = CustomTypeormFields.CharacterString({ db_column: 'trade' });
    qualification_summary = CustomTypeormFields.Text({
        db_column: 'qualification_summary',
    });
    skill_summary = CustomTypeormFields.Text({ db_column: 'skill_summary' });
    experience_years = CustomTypeormFields.Integer({
        db_column: 'experience_years',
    });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
